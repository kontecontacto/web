// Dibuja las publicaciones de posts.js con Chrome sin ventana (1080×1350) y deja los JPG en public/marketing/redes/,
// que se sirven en https://www.konte.es/marketing/redes/ cuando se sube la web. Antes comprueba que todas
// cumplen las reglas (comun.mjs): si alguna no, no dibuja nada y dice qué falla.
//   node marketing/redes/generar.mjs [--desde 29] [--solo 3,7] [--comprobar]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DIR, SALIDA, leerPosts, validar, base, imagenes, textoInstagram, textoLinkedin } from './comun.mjs';

const arg0 = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const FUENTE = arg0('fuente') || 'posts.js';           // otro archivo de publicaciones, para pruebas
const PLANTILLA = arg0('plantilla') || 'plantilla.html';
const DESTINO = arg0('salida') ? path.resolve(arg0('salida')) : SALIDA;
const POSTS = leerPosts(FUENTE);
const arg = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const desde = Number(arg('desde') || 0);
const solo = arg('solo') ? arg('solo').split(',').map(Number) : null;
const toca = i => (solo ? solo.includes(i + 1) : i + 1 >= desde);
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const esperar = ms => new Promise(r => setTimeout(r, ms));

const fallos = [];
const nombres = new Set();
POSTS.forEach((p, i) => {
  for (const e of validar(p)) fallos.push(`${base(p, i)}: ${e}`);
  if (nombres.has(p.archivo)) fallos.push(`${base(p, i)}: nombre repetido`);
  nombres.add(p.archivo);
});
if (fallos.length) { console.error('No cumplen las reglas:\n  ' + fallos.join('\n  ')); process.exit(1); }
if (process.argv.includes('--comprobar')) { console.log(`Las ${POSTS.length} publicaciones cumplen las reglas.`); process.exit(0); }

fs.mkdirSync(DESTINO, { recursive: true });
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'konte-redes-'));
const puerto = 9480 + Math.floor(Math.random() * 40);
const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, '--hide-scrollbars',
  '--force-device-scale-factor=1', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let hechas = 0; const noCaben = [];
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
  await s('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1350, deviceScaleFactor: 1, mobile: false });
  const url = 'file:///' + path.join(DIR, PLANTILLA).replace(/\\/g, '/');
  const valor = async e => (await s('Runtime.evaluate', { expression: e, returnByValue: true })).result.result?.value;
  for (let i = 0; i < POSTS.length; i++) {
    if (!toca(i)) continue;
    const archivos = imagenes(POSTS[i], i);
    for (let k = 1; k <= archivos.length; k++) {
      await s('Page.navigate', { url: `${url}?n=${i + 1}&d=${k}&src=${FUENTE}` });
      for (let t = 0; t < 80; t++) { if (await valor('window.LISTO === true && [...document.images].every(x => x.complete)')) break; await esperar(100); }
      await esperar(200);
      if (!(await valor('window.CABE'))) noCaben.push(`${base(POSTS[i], i)} diapositiva ${k}`);
      let r; for (let z = 0; z < 5 && !r; z++) r = await Promise.race([s('Page.captureScreenshot', { format: 'jpeg', quality: 90, clip: { x: 0, y: 0, width: 1080, height: 1350, scale: 1 } }), esperar(8000).then(() => null)]);
      if (!r?.result) throw new Error('Chrome no devuelve la captura de ' + archivos[k - 1]);
      fs.writeFileSync(path.join(DESTINO, archivos[k - 1]), Buffer.from(r.result.data, 'base64'));
    }
    hechas++;
  }
  ws.close();
} finally { ch.kill(); }

// Los textos, para revisarlos de un vistazo
const md = ['# Textos de las publicaciones de Konte', ''].concat(POSTS.map((p, i) =>
  `## ${base(p, i)} · ${p.pilar}\n\n### Instagram\n\n${textoInstagram(p)}\n\n### LinkedIn\n\n${textoLinkedin(p)}\n`));
if (FUENTE === 'posts.js') fs.writeFileSync(path.join(DIR, 'textos.md'), md.join('\n'));
console.log(`hechas ${hechas} publicaciones en ${SALIDA}`);
if (noCaben.length) { console.error('El texto no cabe (acórtalo):\n  ' + noCaben.join('\n  ')); process.exit(1); }
