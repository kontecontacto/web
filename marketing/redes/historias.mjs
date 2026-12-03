// Historias de Instagram de Konte: 2 al día, todos los días, hechas con las diapositivas de las publicaciones.
// El día que sale una publicación: a mediodía su segunda diapositiva y por la noche (cuando ya está en el feed) la portada
// con «Nuevo en el perfil». Los demás días, las demás diapositivas de la última publicación, en orden (se repiten si hace falta).
//   node marketing/redes/historias.mjs generar [--desde 29]   dibuja public/marketing/redes/historias/h-NNN-nombre-K.jpg
//   node marketing/redes/historias.mjs enviar [--prueba]       las programa en el calendario de conpase.com
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DIR, SALIDA, WEB, leerPosts, leerEnv, base, imagenes } from './comun.mjs';

const POSTS = leerPosts();
const CARPETA = path.join(SALIDA, 'historias');
const ESTADO = path.join(DIR, 'historias.json');
const orden = process.argv[2];
const arg = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const esperar = ms => new Promise(r => setTimeout(r, ms));
const nombre = (p, i, k) => `h-${base(p, i)}-${k}.jpg`;
const etiqueta = d => d.tipo === 'portada' ? 'Nuevo en el perfil' : d.tipo === 'movil' ? 'Así funciona' : d.tipo === 'cierre' ? 'Hablemos' : 'Guárdalo';

async function generar() {
  const desde = Number(arg('desde') || 0);
  fs.mkdirSync(CARPETA, { recursive: true });
  const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'konte-historias-'));
  const puerto = 9530 + Math.floor(Math.random() * 40);
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  let hechas = 0;
  try {
    let v; for (let i = 0; i < 60 && !v; i++) { try { v = await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json(); } catch { await esperar(250); } }
    if (!v) throw new Error('Chrome no arranca');
    const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r, { once: true }));
    let n = 0; const pend = new Map();
    ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
    const cmd = (method, params = {}, sessionId) => new Promise(res => { const id = ++n; pend.set(id, res); ws.send(JSON.stringify({ id, method, params, sessionId })); });
    const { result: { targetId } } = await cmd('Target.createTarget', { url: 'about:blank' });
    const { result: { sessionId } } = await cmd('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, x) => cmd(m, x, sessionId);
    await s('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
    const url = 'file:///' + path.join(DIR, 'historia.html').replace(/\\/g, '/');
    const valor = async e => (await s('Runtime.evaluate', { expression: e, returnByValue: true })).result.result?.value;
    for (let i = 0; i < POSTS.length; i++) {
      if (i + 1 < desde) continue;
      const p = POSTS[i];
      const slides = imagenes(p, i);
      for (let k = 1; k <= slides.length; k++) {
        if (!fs.existsSync(path.join(SALIDA, slides[k - 1]))) throw new Error(`Falta ${slides[k - 1]}: ejecuta antes generar.mjs`);
        const qs = new URLSearchParams({ img: `../../public/marketing/redes/${slides[k - 1]}`, et: etiqueta(p.diapositivas[k - 1]), tema: (i + k) % 2 ? 'azul' : '' });
        await s('Page.navigate', { url: `${url}?${qs}` });
        for (let t = 0; t < 80; t++) { if (await valor('window.LISTO === true')) break; await esperar(100); }
        await esperar(150);
        let r; for (let z = 0; z < 5 && !r; z++) r = await Promise.race([s('Page.captureScreenshot', { format: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: 1080, height: 1920, scale: 1 } }), esperar(8000).then(() => null)]);
        if (!r?.result) throw new Error('Chrome no devuelve la captura de ' + nombre(p, i, k));
        fs.writeFileSync(path.join(CARPETA, nombre(p, i, k)), Buffer.from(r.result.data, 'base64'));
        hechas++;
      }
    }
    ws.close();
  } finally { ch.kill(); }
  console.log(`hechas ${hechas} historias en ${CARPETA}`);
}

// --- fechas ---
const hoyMadrid = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
const diaMadrid = iso => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date(iso));
const sumar = (dia, n) => { const d = new Date(dia + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const entre = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000);
function madrid(dia, h, min) {
  const [y, m, d] = dia.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, h, min);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(guess)).map(x => [x.type, x.value]));
  return new Date(guess - (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - guess)).toISOString();
}
const hora = (desde, hasta) => { const m = (desde / 5 + Math.floor(Math.random() * ((hasta - desde) / 5 + 1))) * 5; return [Math.floor(m / 60), m % 60]; };

/** Día real (en el calendario de conpase.com) de cada publicación del feed de Instagram; si no responde, enviados.json. */
async function diasDelFeed(env) {
  const porArchivo = new Map(POSTS.map((p, i) => [p.archivo, i]));
  const dias = [];
  try {
    const r = await fetch(`${env.MARKETING_INGEST_URL || 'https://conpase.com/api/admin/marketing/ingest'}?brand=konte`, { headers: { 'x-marketing-key': env.MARKETING_INGEST_KEY } });
    const j = await r.json();
    for (const x of j.posts || []) {
      if (x.canal !== 'instagram' || (x.formato || 'feed') !== 'feed' || x.estado === 'anulada') continue;
      const a = String(x.archivo).replace(/^konte-ig-/, '');
      if (porArchivo.has(a)) dias.push({ dia: diaMadrid(x.programada), i: porArchivo.get(a) });
    }
  } catch { /* sin conexión */ }
  if (!dias.length) {
    const env2 = JSON.parse(fs.readFileSync(path.join(DIR, 'enviados.json'), 'utf8'));
    for (const [a, e] of Object.entries(env2)) if (porArchivo.has(a)) dias.push({ dia: e.dia, i: porArchivo.get(a) });
  }
  return dias.sort((a, b) => a.dia.localeCompare(b.dia));
}

async function enviar() {
  const prueba = process.argv.includes('--prueba');
  const env = leerEnv();
  const hechos = fs.existsSync(ESTADO) ? JSON.parse(fs.readFileSync(ESTADO, 'utf8')) : {};
  const feed = await diasDelFeed(env);
  if (!feed.length) { console.error('ERROR: no hay publicaciones del feed para acompañar'); process.exit(1); }
  const ultimo = feed.at(-1).dia;
  const plan = [];
  // Desde mañana hasta dos días después de la última publicación programada
  for (let dia = sumar(hoyMadrid(), 1); dia <= sumar(ultimo, 2); dia = sumar(dia, 1)) {
    if (hechos[dia]) continue;
    const previa = feed.filter(x => x.dia <= dia).at(-1);
    if (!previa) continue;
    const p = POSTS[previa.i], n = p.diapositivas.length, k = entre(previa.dia, dia);
    let elegidas;
    if (k === 0) elegidas = n > 1 ? [[2, 12 * 60, 13 * 60 + 30], [1, 21 * 60, 21 * 60 + 45]] : [[1, 21 * 60, 21 * 60 + 45]];
    else { const a = (2 * k) % n, b = (2 * k + 1) % n; elegidas = [[a + 1, 11 * 60, 13 * 60]]; if (b !== a) elegidas.push([b + 1, 17 * 60, 19 * 60]); }
    elegidas.forEach(([slide, d, h], j) => {
      const [hh, mm] = hora(d, h);
      const f = nombre(p, previa.i, slide);
      if (!fs.existsSync(path.join(CARPETA, f))) throw new Error(`Falta ${f}: ejecuta historias.mjs generar`);
      const urlImg = `${WEB}/marketing/redes/historias/${f}`;
      plan.push({ dia, item: { brand: 'konte', canal: 'instagram', formato: 'historia', archivo: `konte-hi-${dia}-${j + 1}`,
        titulo: `Historia · ${p.diapositivas[0].titulo.replace(/\*/g, '')}`, texto: 'konte.es', imagenUrl: urlImg, imagenes: [urlImg], programada: madrid(dia, hh, mm) } });
    });
  }
  if (prueba) { for (const x of plan) console.log(x.dia, x.item.programada.slice(11, 16) + 'Z', x.item.imagenUrl.split('/').pop()); console.log(plan.length, 'historias'); return; }
  if (!plan.length) { console.log(JSON.stringify({ historiasEnviadas: 0, hasta: sumar(ultimo, 2) })); return; }
  const malas = [];
  for (const u of [...new Set(plan.map(x => x.item.imagenUrl))]) { const r = await fetch(u, { method: 'HEAD' }).catch(() => null); if (!r || !r.ok) malas.push(u); }
  if (malas.length) { console.error(`ERROR: ${malas.length} historias aún no están en la web (git push y espera):\n  ` + malas.slice(0, 5).join('\n  ')); process.exit(1); }
  let total = 0;
  for (let k = 0; k < plan.length; k += 50) {
    const tanda = plan.slice(k, k + 50);
    const r = await fetch(env.MARKETING_INGEST_URL || 'https://conpase.com/api/admin/marketing/ingest', { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-marketing-key': env.MARKETING_INGEST_KEY }, body: JSON.stringify({ posts: tanda.map(x => x.item) }) });
    const c = await r.json().catch(() => ({}));
    if (!r.ok) { console.error(`ERROR ${r.status}: ${c.error || 'el servidor no aceptó las historias'}`); break; }
    const malFormato = (c.created || []).filter(x => x.formato && x.formato !== 'historia').length;
    if (malFormato) { console.error(`ERROR: el servidor guardó ${malFormato} historias como publicaciones normales`); process.exit(1); }
    total += c.added || 0;
    for (const x of tanda) hechos[x.dia] = true;
    fs.writeFileSync(ESTADO, JSON.stringify(hechos, null, 1) + '\n');
  }
  console.log(JSON.stringify({ historiasEnviadas: total, hasta: sumar(ultimo, 2) }));
}

if (orden === 'generar') await generar();
else if (orden === 'enviar') await enviar();
else console.log('Uso: node marketing/redes/historias.mjs generar [--desde N] | enviar [--prueba]');
