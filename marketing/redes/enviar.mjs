// Programa las publicaciones de posts.js en el calendario centralizado de conpase.com (Admin → Marketing),
// en Instagram y en LinkedIn, y apunta en enviados.json lo que ya se mandó (así nunca se manda dos veces).
//
// Ritmo: 4 días por semana de lunes a viernes, elegidos al azar; la primera semana de cada mes, 5 días.
// Cada día, la misma publicación en LinkedIn por la mañana (8:30-10:00) y en Instagram por la tarde (18:30-20:30), hora de Madrid.
// Sin publicar en festivos nacionales (8 y 24-25 de diciembre, 31 de diciembre, 1 y 6 de enero).
//
//   node marketing/redes/enviar.mjs estado            cuántos días hay cubiertos y si hacen falta más publicaciones
//   node marketing/redes/enviar.mjs esperar           espera a que las imágenes nuevas estén en www.konte.es (tras git push)
//   node marketing/redes/enviar.mjs enviar [--prueba] manda las que faltan (--prueba: enseña el plan y no manda nada)
import fs from 'node:fs';
import path from 'node:path';
import { DIR, leerPosts, leerEnv, validar, urls, textoInstagram, textoLinkedin } from './comun.mjs';

const ESTADO = path.join(DIR, 'enviados.json');
const MINIMO_DIAS = 25;   // si quedan menos días programados, hay que escribir más
const OBJETIVO_DIAS = 45; // y se escriben las que hagan falta para llegar a mes y medio
const FESTIVOS = ['12-08', '12-24', '12-25', '12-31', '01-01', '01-06'];

const POSTS = leerPosts();
const enviados = fs.existsSync(ESTADO) ? JSON.parse(fs.readFileSync(ESTADO, 'utf8')) : {};
const guardar = () => fs.writeFileSync(ESTADO, JSON.stringify(enviados, null, 1) + '\n');
const orden = process.argv[2];

// --- fechas (en días "YYYY-MM-DD" de calendario de Madrid) ---
const hoyMadrid = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
const sumar = (dia, n) => { const d = new Date(dia + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diaSemana = dia => new Date(dia + 'T12:00:00Z').getUTCDay(); // 0 domingo
const lunes = dia => sumar(dia, -((diaSemana(dia) + 6) % 7));
const entre = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000);
/** Hora de pared en Madrid -> ISO en UTC (respeta el horario de verano). */
function madrid(dia, h, min) {
  const [y, m, d] = dia.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, h, min);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(guess)).map(x => [x.type, x.value]));
  const visto = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  return new Date(guess - (visto - guess)).toISOString();
}
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const hora = (desde, hasta) => { const m = azar(desde / 5, hasta / 5) * 5; return [Math.floor(m / 60), m % 60]; };

const diasUsados = () => Object.values(enviados).map(e => e.dia).sort();
const ultimoDia = () => diasUsados().at(-1) || null;

/** Siguientes `n` días de publicación a partir de mañana (o del último día ya programado). */
function planificar(n) {
  const usados = new Set(diasUsados());
  const hoy = hoyMadrid();
  let dia = sumar(ultimoDia() && ultimoDia() > hoy ? ultimoDia() : hoy, 1);
  const elegidos = new Map(); // lunes -> días elegidos de esa semana
  const out = [];
  for (let guard = 0; out.length < n && guard < 400; guard++, dia = sumar(dia, 1)) {
    const ds = diaSemana(dia);
    if (ds === 0 || ds === 6 || FESTIVOS.includes(dia.slice(5))) continue;
    const l = lunes(dia);
    if (!elegidos.has(l)) {
      // La primera semana del mes (su lunes cae entre el 1 y el 7) lleva 5 días; las demás, 4 al azar
      const cupo = Number(l.slice(8)) <= 7 ? 5 : 4;
      const laborables = [0, 1, 2, 3, 4].map(i => sumar(l, i)).filter(x => !FESTIVOS.includes(x.slice(5)));
      const yaHay = laborables.filter(x => usados.has(x));
      const libres = laborables.filter(x => !usados.has(x) && x > hoy).sort(() => Math.random() - 0.5);
      elegidos.set(l, new Set([...yaHay, ...libres].slice(0, Math.max(0, cupo))));
    }
    if (elegidos.get(l).has(dia) && !usados.has(dia)) out.push(dia);
  }
  return out;
}

function estado() {
  const hoy = hoyMadrid();
  const ultimo = ultimoDia();
  const dias = ultimo && ultimo > hoy ? entre(hoy, ultimo) : 0;
  const sinEnviar = POSTS.filter(p => !enviados[p.archivo]).length;
  // días que cubrirían también las que están escritas pero sin enviar (~4,25 por semana)
  const diasConPendientes = dias + Math.round(sinEnviar * 7 / 4.25);
  const faltan = Math.max(0, Math.ceil((OBJETIVO_DIAS - diasConPendientes) * 4.25 / 7));
  return { hoy, ultimoDiaProgramado: ultimo, diasCubiertos: dias, escritasSinEnviar: sinEnviar,
    hacenFaltaPublicaciones: diasConPendientes < MINIMO_DIAS, publicacionesQueEscribir: diasConPendientes < MINIMO_DIAS ? faltan : 0,
    siguienteNumero: POSTS.length + 1, total: POSTS.length };
}

async function vivas(lista) {
  const malas = [];
  for (const u of lista) { const r = await fetch(u, { method: 'HEAD' }).catch(() => null); if (!r || !r.ok) malas.push(u); }
  return malas;
}

if (orden === 'estado') {
  console.log(JSON.stringify(estado(), null, 1));
} else if (orden === 'esperar') {
  const pendientes = POSTS.map((p, i) => [p, i]).filter(([p]) => !enviados[p.archivo]).flatMap(([p, i]) => urls(p, i));
  for (let t = 0; t < 40; t++) { // hasta ~10 minutos
    const malas = await vivas(pendientes);
    if (!malas.length) { console.log(`Las ${pendientes.length} imágenes ya están en la web.`); process.exit(0); }
    if (t === 0) console.log(`Esperando ${malas.length} imágenes en www.konte.es…`);
    await new Promise(r => setTimeout(r, 15000));
  }
  console.error('ERROR: las imágenes no aparecen en www.konte.es. ¿Se hizo git push y terminó el despliegue de GitHub?'); process.exit(1);
} else if (orden === 'enviar') {
  const prueba = process.argv.includes('--prueba');
  const env = leerEnv();
  const url = env.MARKETING_INGEST_URL || 'https://conpase.com/api/admin/marketing/ingest';
  if (!prueba && !env.MARKETING_INGEST_KEY) { console.error('ERROR: falta MARKETING_INGEST_KEY en marketing/redes/.env'); process.exit(1); }
  const pendientes = POSTS.map((p, i) => [p, i]).filter(([p]) => !enviados[p.archivo]);
  const malasReglas = pendientes.flatMap(([p]) => validar(p).map(e => `${p.archivo}: ${e}`));
  if (malasReglas.length) { console.error('No cumplen las reglas:\n  ' + malasReglas.join('\n  ')); process.exit(1); }
  if (!pendientes.length) { console.log(JSON.stringify({ enviadas: 0, ...estado() })); process.exit(0); }
  if (!prueba) {
    const malas = await vivas(pendientes.flatMap(([p, i]) => urls(p, i)));
    if (malas.length) { console.error(`ERROR: ${malas.length} imágenes aún no están en la web (haz git push y espera el despliegue):\n  ` + malas.slice(0, 5).join('\n  ')); process.exit(1); }
  }
  const dias = planificar(pendientes.length);
  const plan = pendientes.map(([p, i], j) => {
    const dia = dias[j];
    const [hl, ml] = hora(8 * 60 + 30, 10 * 60);
    const [hi, mi] = hora(18 * 60 + 30, 20 * 60 + 30);
    const imgs = urls(p, i);
    const comun = { brand: 'konte', titulo: p.diapositivas[0].titulo.replace(/\*/g, ''), imagenUrl: imgs[0], imagenes: imgs };
    return { p, dia, posts: [
      { ...comun, canal: 'linkedin', archivo: `konte-li-${p.archivo}`, texto: textoLinkedin(p), programada: madrid(dia, hl, ml) },
      { ...comun, canal: 'instagram', archivo: `konte-ig-${p.archivo}`, texto: textoInstagram(p), programada: madrid(dia, hi, mi) },
    ] };
  });
  if (prueba) {
    for (const x of plan) console.log(x.dia, ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][diaSemana(x.dia)], x.posts.map(y => `${y.canal} ${y.programada.slice(11, 16)}Z`).join(' · '), x.p.archivo, `(${x.posts[0].imagenes.length} img)`);
    process.exit(0);
  }
  let total = 0, sinCarrusel = 0;
  for (let k = 0; k < plan.length; k += 20) {
    const tanda = plan.slice(k, k + 20);
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-marketing-key': env.MARKETING_INGEST_KEY },
      body: JSON.stringify({ posts: tanda.flatMap(x => x.posts) }) });
    const cuerpo = await r.json().catch(() => ({}));
    if (!r.ok) { console.error(`ERROR ${r.status}: ${cuerpo.error || 'el servidor no aceptó el envío'}`); guardar(); process.exit(1); }
    const mandadas = new Map(tanda.flatMap(x => x.posts).map(y => [y.archivo, y.imagenes.length]));
    for (const c of cuerpo.created || []) if ((c.imagenes || []).length < (mandadas.get(c.archivo) || 0)) sinCarrusel++;
    total += cuerpo.added || 0;
    const ahora = new Date().toISOString();
    for (const x of tanda) enviados[x.p.archivo] = { dia: x.dia, linkedin: x.posts[0].programada, instagram: x.posts[1].programada, enviado: ahora };
    guardar();
  }
  console.log(JSON.stringify({ enviadas: total, ...(sinCarrusel ? { avisoServidorSinCarrusel: sinCarrusel } : {}), ...estado() }, null, 1));
} else {
  console.log('Uso: node marketing/redes/enviar.mjs estado | esperar | enviar [--prueba]');
}
