// Lo que comparten generar.mjs y enviar.mjs: leer posts.js, las reglas que debe cumplir cada publicación,
// los nombres de las imágenes y los textos finales de Instagram y LinkedIn.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const DIR = path.dirname(fileURLToPath(import.meta.url));
export const RAIZ = path.resolve(DIR, '..', '..');
export const SALIDA = path.join(RAIZ, 'public', 'marketing', 'redes'); // se sirve en https://www.konte.es/marketing/redes/
export const WEB = 'https://www.konte.es';

export function leerPosts(archivo = 'posts.js') {
  const codigo = fs.readFileSync(path.join(DIR, archivo), 'utf8');
  return vm.runInNewContext(codigo + '\n;POSTS', {});
}

export function leerEnv() {
  const f = path.join(DIR, '.env');
  const env = {};
  if (fs.existsSync(f)) for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m) env[m[1]] = m[2];
  }
  return { ...env, ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('MARKETING_'))) };
}

export const base = (p, i) => `${String(i + 1).padStart(3, '0')}-${p.archivo}`;
export const imagenes = (p, i) => p.diapositivas.map((_, k) => `${base(p, i)}-${k + 1}.jpg`);
export const urls = (p, i) => imagenes(p, i).map(f => `${WEB}/marketing/redes/${f}`);

const limpio = s => String(s || '').replace(/\*/g, '');
export const textoInstagram = p => [...p.ig, 'Más en konte.es (enlace en la bio).', p.hashtags.join(' ')].map(limpio).join('\n\n');
export const textoLinkedin = p => [...p.li, 'Más en https://www.konte.es', p.hashtags.slice(0, 3).join(' ')].map(limpio).join('\n\n');

const PROHIBIDO = [/!/, /¡/, /\p{Extended_Pictographic}/u, /siguiente nivel/i, /revolucion/i, /descubre c[oó]mo/i, /optimiza tus/i, /\bvende m[aá]s\b/i, /\blleva tu negocio\b/i, /\bgarantizad/i];
const TIPOS = ['portada', 'texto', 'lista', 'comparar', 'movil', 'cierre'];
const PANTALLAS = ['citas', 'crm', 'stock', 'panel', 'ticket', 'fichaje']; // las define plantilla.html

/** Devuelve la lista de problemas de una publicación (vacía si cumple). */
export function validar(p) {
  const e = [];
  if (!/^[a-z0-9-]{3,60}$/.test(p.archivo || '')) e.push('archivo: solo minúsculas, números y guiones');
  const ds = p.diapositivas || [];
  if (ds.length < 1 || ds.length > 4) e.push('de 1 a 4 diapositivas (el calendario admite 4 imágenes)');
  if (ds[0]?.tipo !== 'portada') e.push('la primera diapositiva es la portada');
  if (ds.length > 1 && ds.at(-1)?.tipo !== 'cierre') e.push('la última diapositiva es el cierre');
  ds.forEach((d, k) => {
    const n = `diapositiva ${k + 1}`;
    if (!TIPOS.includes(d.tipo)) e.push(`${n}: tipo desconocido ${d.tipo}`);
    if (!d.titulo) e.push(`${n}: falta el título`);
    if (d.tipo === 'portada' && limpio(d.titulo).split(/\s+/).length > 9) e.push(`${n}: portada de 9 palabras como mucho`);
    if (d.tipo !== 'portada' && d.tipo !== 'cierre' && limpio(d.titulo).length > 48) e.push(`${n}: título de menos de 48 caracteres`);
    if (d.icono) e.push(`${n}: los iconos 3D ya no se usan (pon foto o pantalla)`);
    if (d.foto && !fs.existsSync(path.join(DIR, 'fotos', d.foto))) e.push(`${n}: no existe fotos/${d.foto}`);
    if ((d.pantalla || d.tipo === 'movil') && !PANTALLAS.includes(d.pantalla)) e.push(`${n}: pantalla desconocida ${d.pantalla}`);
    if (d.tipo === 'movil' && (!d.datos || d.datos.length < 2 || d.datos.length > 3 || d.datos.some(x => limpio(x[0]).length > 24 || limpio(x[1]).length > 45))) e.push(`${n}: 2 o 3 datos (título de menos de 24 caracteres, detalle de menos de 45)`);
    if (d.texto && limpio(d.texto).length > 230) e.push(`${n}: texto de menos de 230 caracteres`);
    if (d.tipo === 'lista' && (!d.items || d.items.length < 2 || d.items.length > 4 || d.items.some(x => limpio(x).length > 40))) e.push(`${n}: lista de 2 a 4 puntos de menos de 40 caracteres`);
    if (d.tipo === 'comparar' && (!d.filas || d.filas.length < 2 || d.filas.length > 4)) e.push(`${n}: de 2 a 4 filas`);
    for (const x of [d.titulo, d.sub, d.texto, d.etiqueta, ...(d.items || []), ...(d.filas || []).flat(), ...(d.datos || []).flat()])
      if (x && PROHIBIDO.some(r => r.test(x))) e.push(`${n}: frase o signo prohibido en «${x}»`);
  });
  for (const red of ['ig', 'li']) {
    const t = p[red];
    if (!Array.isArray(t) || t.length < 1 || t.length > 4) e.push(`${red}: de 1 a 4 párrafos`);
    else for (const x of t) {
      if (x.length > 420) e.push(`${red}: párrafo de menos de 420 caracteres`);
      if (PROHIBIDO.some(r => r.test(x))) e.push(`${red}: frase o signo prohibido en «${x.slice(0, 50)}…»`);
      if (/#\w/.test(x)) e.push(`${red}: los hashtags van en «hashtags»`);
    }
  }
  if (!Array.isArray(p.hashtags) || p.hashtags.length < 3 || p.hashtags.length > 5 || p.hashtags.some(h => !/^#[\p{L}0-9]+$/u.test(h))) e.push('hashtags: de 3 a 5, con #');
  return e;
}
