{
/* ===== Lo que se edita seguido ===== */
const CV = {
  es: 'https://drive.google.com/uc?export=download&id=1CpryN4KDSgOH5dWwPK6GuVV47gEgyKS1',
  en: 'https://drive.google.com/uc?export=download&id=1rGv7N9OLhQVB8JeCTNmLs-vsdQbYjlMn',
};
/* Videos de Chocko y Conejos. En /video: nombre.mp4 (original con audio) y nombre-muda.mp4 (vista corta de la tarjeta). */
const HISTORIAS = [['mariana-1', 'Mariana Rodríguez'], ['mariana-2', 'Mariana Rodríguez'], ['mariana-3', 'Mariana Rodríguez'], ['marcela', 'Marcela Mistral']];
/* Máquinas 3D, servidas desde Shopify */
const MODELOS = 'https://cdn.shopify.com/3d/models/';
const MAQ = { a: 'o/808b7f79b9e9ccfd/SM-05PC_3D_lite.glb', b: 'o/a290440b195ebcbe/SM-15V-S_3D_lite.glb', c: 'o/cf11f9e383a4d0d4/SM-07A_3D_lite.glb', d: 'o/21780a9372e15f12/SM-05BA_3D_lite.glb' };
const serie = (k, n, t) => Array.from({ length: n }, (_, i) => ({ img: `img/${k}-${i + 1}.webp`, t }));
const COL = {
  chocko: HISTORIAS.map(([k, q]) => ({ video: `video/${k}.mp4`, foto: `img/${k}.webp`, vert: true, t: [q + ' para Chocko y Conejos', q + ' for Chocko and Conejos'] })),
  moyo: ['crunch', 'choco', 'lila'].map(x => ({ img: `img/moyo-${x}.webp`, t: ['Campaña Chocko + Moyo, diciembre de 2026', 'Chocko + Moyo campaign, December 2026'] })),
  ladrones: [['El Chino, domador de cocodrilos y ex ladrón de casas', 'El Chino, crocodile tamer and former burglar'], ['El Gato, limpiador de cables y ex ladrón de negocios', 'El Gato, cable cleaner and former shop thief'], ['El Güero, hombre bala y ex ladrón de casas', 'El Güero, human cannonball and former burglar'], ['El Pelos, domador de leones y ex ladrón de negocios', 'El Pelos, lion tamer and former shop thief']].map((t, i) => ({ img: `img/ladron-${i + 1}.webp`, t })),
  andrade: [{ video: 'video/andrade.mp4', foto: 'img/v-andrade.webp', t: ['Concepto de documental: Andrade, el renacimiento de la ciudad jardín', 'Documentary concept: Andrade, rebirth of the garden city'] }, { img: 'img/andrade-portada.webp', t: ['Memorias de la Andrade, portada', 'Memorias de la Andrade, cover'] }, { img: 'img/andrade-indice.webp', t: ['El índice de la revista', 'The table of contents'] }],
  camila: [{ video: 'video/camila.mp4', foto: 'img/v-camila.webp', vert: true, t: ['Camila en Plaza Norte', 'Camila at Plaza Norte'] }],
  providencia: [{ video: 'video/providencia.mp4', foto: 'img/v-providencia.webp', vert: true, t: ['Providencia, Durango', 'Providencia, Durango'] }],
  italian: [{ video: 'video/italian.mp4', foto: 'img/v-italian.webp', t: ['Video interno para Italian Coffee León', 'Internal video for Italian Coffee León'] }, ...serie('italian', 6, ['Italian Coffee León', 'Italian Coffee León'])],
  denver: serie('denver', 8, ['Denver Icy', 'Denver Icy']), evacolors: serie('evacolors', 5, ['Stand de Evacolors, Expo Empaque Norte', 'Evacolors booth, Expo Empaque Norte']),
  chimirica: serie('chi', 6, ['Chimirica', 'Chimirica']), centinela: serie('centinela', 4, ['Centinela', 'Centinela']), mex7: serie('mex7', 5, ['Mex7 Boots', 'Mex7 Boots']),
  bikia: serie('bikia', 5, ['Bikia', 'Bikia']), ecoparque: serie('ecoparque', 5, ['Ecoparque Providencia', 'Ecoparque Providencia']), paseo: serie('paseo', 5, ['Paseo Morelos', 'Paseo Morelos']),
  campestre: serie('campestre', 4, ['Campestre Providencia', 'Campestre Providencia']), suma: serie('suma', 5, ['Suma Lift', 'Suma Lift']), wellness: serie('wellness', 5, ['Wellness No Brand', 'Wellness No Brand']), acabados: serie('acabados', 5, ['Acabados del Pacífico', 'Acabados del Pacífico']),
};
/* marca: [logo, fondo oscuro, galería] */
const LOGOS = {
  'Acabados del Pacífico': ['acabadospac', 0, 'acabados'], 'Agro Guanajuato': ['agroguanajuato'], 'Bikia': ['bikia', 0, 'bikia'], 'Campestre Providencia': ['campestreprov', 0, 'campestre'],
  'Centinela': ['centinela', 0, 'centinela'], 'Chimirica': ['chimirica', 0, 'chimirica'], 'Denver Icy': ['denvericy', 0, 'denver'], 'Dra. Karen Kelly': ['drakkelly', 0], 'Ecoparque Providencia': ['ecoparqueprov', 0, 'ecoparque'],
  'Evacolors': ['evacolors', 0, 'evacolors'], 'Italian Coffee León': ['italiancoffee', 0, 'italian'], 'Mercadoctor': ['mercadoctor', 0], 'Mex7 Boots': ['mex7boots', 0, 'mex7'], 'Paseo Morelos': ['paseomorelos', 0, 'paseo'],
  'Plaza Norte': ['plazanorte', 0, 'camila'], 'Rocarent': ['rocarent'], 'Suma Lift': ['sumalift', 0, 'suma'], 'Torre Neen': ['torreneen', 0], 'Tortigama': ['tortigama'], 'Vallua': ['vallua'], 'Wellness No Brand': ['wellnessnb', 0, 'wellness'],
};
const ONDA = [13,19,35,44,47,46,87,91,90,91,96,90,90,98,95,95,96,91,69,71,68,69,80,69,80,63,55,80,82,82,70,78,85,81,82,79,78,78,78,81,75,76,81,83,78,51,82,89,72,82,77,83,76,79,70,76,52,74,76,79,65,56,78,69,73,79,66,44,75,75,73,81,77,76,56,71,100,88,51,76,87,83,82,66,52,84,65,49,82,71,78,77,69,69,76,40];
const RASTREO = 'https://script.google.com/macros/s/AKfycbx0k6TAsmluVViDj2hxQp2GaucT88WtSvpckj7uPcLtCd68omY6W6fmZx-a7x2aZtdr/exec';
const SITIO = 'portafolio-2026-ai.vercel.app';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const publicado = location.hostname === SITIO;
const params = new URLSearchParams(location.search);
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };

/* ===== Gráficas ===== */
let vista = 'prom';
/* Ventas por campañas y web, índice: promedio mensual de enero a junio de 2025 = 100.
   Fuente: registro de ventas, enero de 2025 a noviembre de 2026. */
const MESES = [['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']];
const V25 = [239, 86, 39, 49, 126, 61, 160, 88, 100, 279, 337, 198], V26 = [89, 0, 245, 209, 235, 205, 377, 80, 106, 112, 137];
const SEM = [[100, ['ene a jun 25', 'Jan–Jun 25']], [194, ['jul a dic 25', 'Jul–Dec 25']], [164, ['ene a jun 26', 'Jan–Jun 26']], [162, ['jul a nov 26', 'Jul–Nov 26']]];
const TITULAR = {
  prom: ['+94%', ['en ventas por marketing, del primer al segundo semestre de 2025', 'in marketing-driven sales, first to second half of 2025'], ['', '']],
  a25: ['+94%', ['de julio a diciembre contra enero a junio', 'July to December vs January to June'], [' La temporada alta va de octubre a enero.', ' High season runs from October to January.']],
  a26: ['+64%', ['de enero a junio contra los mismos meses de 2025', 'January to June vs the same months of 2025'], [' En gris, 2025.', ' 2025 in gray.']],
};
const pintarVentas = n => {
  const [num, t, extra] = TITULAR[vista], alto = (v, tope) => Math.max(v / tope * 74, .8);
  $('#num').textContent = num; $('#num-t').textContent = t[n];
  $('#nota-v').textContent = $('#nota-v').dataset[n ? 'en' : 'es'] + extra[n];
  const d = vista === 'prom' ? SEM.map(([v, m], i) => [v, m[n], i > 0]) : vista === 'a25' ? V25.map((v, i) => [v, MESES[n][i], i > 5]) : V26.map((v, i) => [v, MESES[n][i], 1, V25[i]]);
  const tope = vista === 'prom' ? 194 : 377;
  $('#ventas').className = 'barras' + (vista === 'prom' ? ' dos' : '');
  $('#ventas').innerHTML = d.map(([v, m, f, antes], i) => `<div class="${f ? 'f' : ''}"><b>${v}</b>${antes ? `<u><i class="antes" style="height:${alto(antes, tope) * 1.24}%"></i><i style="height:${alto(v, tope) * 1.24}%;animation-delay:${i * 35}ms"></i></u>` : `<i style="height:${alto(v, tope)}%;animation-delay:${i * 35}ms"></i>`}<span>${m}</span></div>`).join('');
  $('#ventas').setAttribute('aria-label', d.map(x => x[1] + ' ' + x[0]).join(', '));
};
$$('[data-vista]').forEach(b => b.onclick = () => { vista = b.dataset.vista; $$('[data-vista]').forEach(x => x.setAttribute('aria-pressed', x === b)); pintarVentas(idioma === 'en' ? 1 : 0); enviar('evidence_click', { evidence_label: 'Gráfica: ' + vista, project_name: 'Galga' }); });
/* [palabra, búsquedas al mes, mes en que estuvo en primero según Semrush] */
const RANK = [['plotter', 27100, ['mayo', 'May']], ['plotter de impresión', 6600, ['mayo', 'May']], ['bordadora', 4400, ['agosto', 'August']], ['papel tissue', 1000, ['mayo', 'May']], ['bordadora industrial', 880, ['agosto', 'August']]];
const pintarRank = n => { $('#rank').innerHTML = RANK.map(([p, v, m]) => `<li><b>1</b><span>${p}<small>${m[n]}${n ? ' 2026' : ' de 2026'}</small></span><em>${v.toLocaleString('en-US')} ${n ? 'a month' : 'al mes'}</em></li>`).join(''); };
const VISITAS = [[0, 0, ['dic 24', 'Dec 24']], [4, 651, ['abr 25', 'Apr 25']], [8, 3245, ['ago 25', 'Aug 25']], [15, 4524, ['mar 26', 'Mar 26']]];
const pintarVisitas = n => {
  const p = VISITAS.map(([x, y, t]) => [12 + x / 15 * 366, 172 - y / 4524 * 138, y, t[n]]), l = p.map(q => q[0] + ' ' + q[1]).join(' L');
  $('#linea').innerHTML = `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#4F8EF7" stop-opacity=".5"/><stop offset="1" stop-color="#4F8EF7" stop-opacity="0"/></linearGradient></defs><path d="M${l} L378 176 L12 176Z" fill="url(#g)"/><path d="M${l}" fill="none" stroke="#4F8EF7" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` +
    p.map(([x, y, v, t], i) => { const a = i === 0 ? 'start' : i === 3 ? 'end' : 'middle', X = i === 0 ? 4 : i === 3 ? 390 : x; return `<circle cx="${x}" cy="${y}" r="6" fill="#f5f5f7"/><text class="v" x="${i === 2 ? x - 12 : X}" y="${y - 14}" text-anchor="${i === 2 ? 'end' : a}">${v.toLocaleString('en-US')}</text><text x="${X}" y="202" text-anchor="${a}">${t}</text>`; }).join('');
};

/* ===== Mariana ===== */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const verVideo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });
const pintarHistorias = () => {
  if ($('.historia')) return;
  $('#historias').innerHTML = HISTORIAS.map(([k, q], i) => `<button type="button" class="historia" data-abrir="chocko" data-i="${i}" aria-label="Ver video de ${q}"><video src="video/${k}-muda.mp4" poster="img/${k}.webp" muted loop playsinline preload="none"></video><span class="quien"><span class="mini"></span>${q}</span></button>`).join('');
  $$('.historia video').forEach(v => { v.muted = true; });
  if (!quieto) $$('.historia video').forEach(v => verVideo.observe(v));
};
/* ===== Visor: historias, videos y galerías ===== */
const visor = $('#visor'), medio = $('#medio'), hoja = $('#hoja');
let col = [], pos = 0;
const cuantoVio = () => { const v = medio.querySelector('video'); if (v && v.currentTime > 1) enviar('evidence_click', { evidence_label: `Video ${v.src.split('/').pop().replace('.mp4', '')}: ${Math.round(v.ended ? v.duration : v.currentTime)} de ${Math.round(v.duration)} s` }); };
const mostrar = i => {
  if (i < 0) return;
  if (i >= col.length) return visor.close();
  pos = i; const x = col[i], n = idioma === 'en' ? 1 : 0;
  cuantoVio(); medio.innerHTML = '';
  $('#segs').innerHTML = col.length > 1 || x.video ? col.map((_, j) => `<i style="--a:${j < i || (j === i && x.img) ? 100 : 0}%"></i>`).join('') : '';
  $('#ant').hidden = i === 0; $('#sig').hidden = i === col.length - 1;
  if (x.video) {
    const v = document.createElement('video');
    Object.assign(v, { src: x.video, poster: x.foto, playsInline: true, controls: true });
    if (x.vert) v.className = 'vert';
    v.ontimeupdate = () => $('#segs').children[pos]?.style.setProperty('--a', v.currentTime / (v.duration || 1) * 100 + '%');
    v.onended = () => col.length > 1 && col[pos + 1]?.video && mostrar(pos + 1);
    medio.append(v); v.play().catch(() => {});
  } else { const m = new Image(); m.src = x.img; m.alt = x.t[n]; medio.append(m); }
  $('#leyenda').textContent = x.t[n];
};
const abrir = (k, i) => { parar(); col = COL[k]; if (!visor.open) visor.showModal(); mostrar(i); enviar('evidence_click', { evidence_label: 'ver_' + k, project_name: k }); };
$('#ant').onclick = () => mostrar(pos - 1); $('#sig').onclick = () => mostrar(pos + 1);
visor.addEventListener('close', () => { cuantoVio(); medio.innerHTML = ''; });
visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && pos < col.length - 1) mostrar(pos + 1); if (e.key === 'ArrowLeft') mostrar(pos - 1); });
[visor, hoja].forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target === medio || e.target.closest('[data-cerrar]')) d.close(); }));
document.addEventListener('click', e => { const b = e.target.closest('[data-abrir]'); if (b) abrir(b.dataset.abrir, +(b.dataset.i || 0)); });

/* ===== Radio: el radiecito de la versión anterior, con sus ondas alrededor ===== */
const ondas = $('#ondas'), cx = ondas.getContext('2d');
const dibujar = () => {
  const c = Math.min(ESPECTRO.length / 36 - 1, Math.floor(audio.currentTime * 15)) * 36, suena = !audio.paused && audio.readyState > 2;
  cx.clearRect(0, 0, 640, 640); cx.fillStyle = '#000';
  for (let i = 0; i < 72; i++) {
    const v = suena ? (ESPECTRO[c + (i < 36 ? i : 71 - i)] / 255) ** 1.6 : 0;
    cx.save(); cx.translate(320, 320); cx.rotate((i + .5) / 72 * Math.PI * 2); cx.globalAlpha = .25 + v * .75; cx.beginPath(); cx.roundRect(-4, 232, 8, 8 + v * 76, 4); cx.fill(); cx.restore();
  }
  if (!audio.paused) requestAnimationFrame(dibujar);
};
/* Carga el audio antes de que lo toquen, para que prenda a la primera. */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (audio.paused && audio.readyState < 3) { audio.preload = 'auto'; audio.load(); } } }, { rootMargin: '1200px' }).observe(ondas);
const audio = $('#audio'), onda = $('#onda'), radio = onda.closest('.radio');
onda.innerHTML = ONDA.map(h => `<i style="height:${h}%"></i>`).join('');
function parar() { audio.pause(); }
const pintarRadio = () => { radio.classList.toggle('sonando', !audio.paused); $('#tocar').setAttribute('aria-label', audio.paused ? 'Reproducir el comercial de radio' : 'Pausar'); };
/* Un toque prende, el siguiente apaga. El radio reacciona al momento, aunque el audio siga cargando. */
$('#tocar').onclick = () => {
  if (!audio.paused) return parar();
  if (audio.ended) audio.currentTime = 0;
  audio.play().catch(() => pintarRadio());
  enviar('evidence_click', { evidence_label: 'radio_centinela', project_name: 'Centinela' });
};
audio.onplay = () => { pintarRadio(); dibujar(); };
audio.onpause = () => { pintarRadio(); dibujar(); enviar('evidence_click', { evidence_label: `Radio: ${Math.round(audio.currentTime)} de 29 s`, project_name: 'Centinela' }); };
audio.ontimeupdate = () => { const t = audio.currentTime, f = t / (audio.duration || 29.2); [...onda.children].forEach((b, i) => b.classList.toggle('ya', i / ONDA.length < f)); $('#seg').textContent = '0:' + String(Math.floor(t)).padStart(2, '0'); onda.setAttribute('aria-valuenow', Math.floor(t)); };
dibujar();
const saltar = f => { const ir = () => { audio.currentTime = f * audio.duration; }; audio.readyState ? ir() : (audio.addEventListener('loadedmetadata', ir, { once: true }), audio.load()); audio.play().catch(() => {}); };
onda.onclick = e => { const r = onda.getBoundingClientRect(); saltar((e.clientX - r.left) / r.width); };
onda.onkeydown = e => { const d = { ArrowRight: 3, ArrowLeft: -3 }[e.key]; if (d) { e.preventDefault(); saltar(Math.min(.98, Math.max(0, (audio.currentTime + d) / 29.2))); } };

/* ===== Máquinas 3D =====
   Modelos reales que giran libres. Mientras cargan se ve la foto. */
const giro = $('#giro'), cuadro = $('#cuadro');
let maq = 'a', mv = null;
const giradas = new Set(), ESTACION = { a: 'aletilla', b: 'abertura', c: 'bastilla', d: 'botones' };
const modelo = () => {
  cuadro.src = `img/maq-${maq}.webp`;
  if (!mv) return;
  mv.classList.remove('lista'); mv.setAttribute('src', MODELOS + MAQ[maq]);
};
$$('[data-maq]').forEach(b => b.onclick = () => { if (maq === b.dataset.maq) return; maq = b.dataset.maq; $$('[data-maq]').forEach(x => x.setAttribute('aria-pressed', x === b)); modelo(); enviar('evidence_click', { evidence_label: '3D elegido: ' + ESTACION[maq], project_name: 'Galga' }); });
const sinModelo = () => { if (publicado) return; const p = $('#giro-n'); p.hidden = false; p.textContent = idioma === 'en' ? 'Preview: this is a photo. On the live site it spins.' : 'Vista previa: aquí es una foto. En el sitio publicado gira.'; };
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return; o.disconnect();
  const l = document.createElement('script'); l.type = 'module'; l.src = 'lib/model-viewer.min.js'; l.onerror = sinModelo;
  l.onload = () => {
    mv = document.createElement('model-viewer');
    ['camera-controls', 'auto-rotate', 'disable-zoom', 'disable-pan'].forEach(a => mv.setAttribute(a, ''));
    Object.entries({ 'touch-action': 'pan-y', 'interaction-prompt': 'none', 'auto-rotate-delay': '800', 'rotation-per-second': '24deg', 'shadow-intensity': '.6', 'camera-orbit': '30deg 76deg 100%', alt: 'Máquina SOMAX en 3D' }).forEach(([k, v]) => mv.setAttribute(k, v));
    mv.addEventListener('load', e => { if (e.target === mv && e.detail?.url?.includes(MAQ[maq]) && mv.getDimensions().x > 0) { mv.classList.add('lista'); $('#giro-n').hidden = true; } });
    mv.addEventListener('error', () => { mv.classList.remove('lista'); sinModelo(); });
    mv.addEventListener('camera-change', e => { if (e.detail.source === 'user-interaction' && !giradas.has(maq)) { giradas.add(maq); res.modelo = true; enviar('evidence_click', { evidence_label: '3D girado: ' + ESTACION[maq], project_name: 'Galga' }); } });
    giro.append(mv); modelo();
  };
  document.head.append(l);
}, { rootMargin: '900px' }).observe(giro);

/* ===== Marcas ===== */
const logo = m => { const [k, osc] = LOGOS[m.n]; return `<span class="logo${osc ? ' osc' : ''}"><img src="img/logo-${k}.webp" alt="" loading="lazy"></span>`; };
const pintarMarcas = () => { $('#lista').innerHTML = MARCAS.map((m, i) => `<li><button type="button" data-marca="${i}">${logo(m)}${m.n}</button></li>`).join(''); };
$('#lista').addEventListener('click', e => {
  const b = e.target.closest('[data-marca]'); if (!b) return;
  const m = MARCAS[b.dataset.marca], n = idioma === 'en' ? 1 : 0, g = LOGOS[m.n][2];
  $('#hoja-c').innerHTML = `${logo(m)}<h2>${m.n}</h2><p>${m.d[n]}</p>` +
    (g ? `<div class="tira">${COL[g].map((x, i) => `<button type="button" data-abrir="${g}" data-i="${i}"><img src="${x.img || x.foto}" alt="${x.t[n]}"></button>`).join('')}</div>` : '') +
    `<div class="acciones">${m.e.map(x => `<a class="boton" href="${x[2]}" target="_blank" rel="noopener" data-evento="evidence_click" data-etiqueta="${m.n}: ${x[0]}">${x[n]}</a>`).join('')}</div>`;
  hoja.showModal(); hoja.scrollTop = 0; enviar('project_click', { project_name: m.n });
});

/* ===== Idioma ===== */
$$('[data-en]').forEach(e => { e.dataset.es = e.innerHTML; });
let idioma = 'es';
const ponerIdioma = l => {
  idioma = l;
  const n = l === 'en' ? 1 : 0;
  document.documentElement.lang = l;
  $$('[data-en]').forEach(e => { e.innerHTML = e.dataset[l]; });
  $$('[data-idioma]').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === l));
  $$('[data-cv]').forEach(a => { a.href = CV[l]; });
  pintarVentas(n); pintarRank(n); pintarVisitas(n); pintarHistorias(n); pintarMarcas();
};
$$('[data-idioma]').forEach(b => b.onclick = () => { guardar('fn-idioma', b.dataset.idioma); ponerIdioma(b.dataset.idioma); enviar('language_changed', { label: b.dataset.idioma }); });
/* Los CV en español ya enviados traen ?lang=en por error. Por eso, si el navegador
   está en español gana el español. Para forzar inglés: ?idioma=en */
const navegador = (navigator.language || 'es').slice(0, 2) === 'es' ? 'es' : 'en';
const pedido = params.get('idioma') || leer('fn-idioma') || (params.get('lang') === 'es' ? 'es' : navegador);

/* ===== Medición: mismo Apps Script y mismas hojas que la versión 4 =====
   Nada se envía hasta que una persona toca, mueve el mouse, desliza o teclea. Indeed, LinkedIn
   y los demás robots abren la página pero no hacen eso, así que ya no generan visitas ni correos.
   Para no contarte a ti: abre ?yo=1 una vez en cada navegador. */
if (params.get('yo') === '1') guardar('fn-yo', '1');
const robot = navigator.webdriver || /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|linkedin|indeed|python|curl/i.test(navigator.userAgent);
const medir = publicado && leer('fn-yo') !== '1' && !robot;
let humano = false; const cola = [];
const sesion = 'sid_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
let visitante = leer('fn-vid');
if (!visitante) { visitante = 'vid_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); guardar('fn-vid', visitante); }
const inicio = Date.now();
const res = { vistas: new Set(), tiempos: {}, proyectos: [], evidencias: [], certs: [], links: [], contacto: false, cv: false, modelo: false, toques: 0 };
const mandar = (cuerpo, cierre) => {
  if (cierre && navigator.sendBeacon) return navigator.sendBeacon(RASTREO, new Blob([cuerpo], { type: 'text/plain;charset=UTF-8' }));
  fetch(RASTREO, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: cuerpo }).catch(() => {});
};
function enviar(nombre, datos = {}, cierre) {
  if (nombre === 'project_click') res.proyectos.push(datos.project_name);
  if (nombre === 'evidence_click') res.evidencias.push(datos.evidence_label);
  if (nombre === 'certification_click') res.certs.push(datos.certification_name);
  if (nombre === 'external_link_click') res.links.push(datos.link_label);
  if (nombre === 'contact_click') res.contacto = true;
  if (nombre === 'cv_click') res.cv = true;
  if (!medir) return;
  const cuerpo = JSON.stringify({ event_name: nombre, session_id: sesion, visitor_id: visitante, version: 'v5', language: idioma, page_url: location.href, ...datos });
  if (!humano) { if (!cierre) cola.push(cuerpo); return; }
  mandar(cuerpo, cierre);
}
let actual = '', desde = Date.now();
const corte = () => { if (actual) res.tiempos[actual] = (res.tiempos[actual] || 0) + Math.round((Date.now() - desde) / 1000); desde = Date.now(); };
const resumen = () => {
  corte();
  const [top = '', seg = 0] = Object.entries(res.tiempos).sort((a, b) => b[1] - a[1])[0] || [];
  return { duration_seconds: Math.round((Date.now() - inicio) / 1000), sections_seen: [...res.vistas], section_durations: res.tiempos, top_section: top, top_section_seconds: seg, projects_clicked: res.proyectos, evidence_clicked: res.evidencias, certifications_clicked: res.certs, external_links_clicked: res.links, contact_clicked: res.contacto, cv_clicked: res.cv, model_viewer_interacted: res.modelo };
};
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = e.target.id || 'respaldo';
  corte(); actual = id;
  if (!res.vistas.has(id)) { res.vistas.add(id); enviar('section_view', { section_id: id, section_label: id }); }
}), { rootMargin: '-45% 0px -45% 0px' });
$$('main section').forEach(s => obs.observe(s));
document.addEventListener('click', e => {
  const a = e.target.closest('[data-evento]');
  if (!a) return;
  const t = a.dataset.etiqueta, ev = a.dataset.evento;
  enviar(ev, { label: t, evidence_label: t, certification_name: t, link_label: t, link_url: a.href || '' });
});
let movidas = 0;
const esHumano = e => {
  if (humano || !e.isTrusted || (e.type === 'pointermove' && ++movidas < 4)) return;
  humano = true; cola.splice(0).forEach(c => mandar(c));
};
['pointerdown', 'pointermove', 'touchmove', 'wheel', 'keydown'].forEach(g => addEventListener(g, esHumano, { passive: true, capture: true }));
/* Toques en cosas que no hacen nada: dicen qué esperaba la gente poder abrir. */
document.addEventListener('click', e => {
  if (e.target.closest('a,button,video,model-viewer,dialog,[role=slider]') || ++res.toques > 8) return;
  const f = e.target.closest('.ficha,section');
  enviar('dead_click', { label: (f?.querySelector('h3,h2,b')?.textContent || f?.id || '').trim().slice(0, 80) });
});
/* Al salir se manda el resumen. Si salió por un link de la página, puede volver, y solo se guarda el avance. */
let porLink = 0, cerrada = false;
document.addEventListener('click', e => { if (e.target.closest('a[target=_blank],a[data-cv]')) porLink = Date.now(); });
const cerrar = definitivo => {
  if (cerrada) return definitivo || enviar('session_progress', resumen(), true);
  if (!definitivo && Date.now() - porLink < 3000) return enviar('session_progress', resumen(), true);
  cerrada = true; enviar('session_end', resumen(), true);
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') cerrar(false); else desde = Date.now(); });
addEventListener('pagehide', () => cerrar(true));

ponerIdioma(pedido === 'en' ? 'en' : 'es');
const ua = navigator.userAgent;
enviar('session_start', {
  referrer: document.referrer, viewport: innerWidth + 'x' + innerHeight,
  device: /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android/i.test(ua) ? 'mobile' : 'desktop',
  browser: /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'otro',
  ...Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'company', 'role', 'source'].map(k => [k, params.get(k) || ''])),
});
}
