/* Lizzy Games: dibuja la web a partir de juegos.js. Para añadir juegos no hace falta tocar este archivo. */
{
const T = {
  es: {
    intro: "Juegos de matemáticas para clase, hechos por un maestro de San Francisco. Son gratis y funcionan en Chromebook sin instalar nada.",
    maestros: "Para maestros", todos: "Todos", mas: "Ver más", cerrar: "Cerrar", hueco: "Aquí va el siguiente juego", lema: "Elige tu juego de la pared", pasa: "Pasa el ratón por una viñeta y verás el juego en marcha.", toca: "En «Ver más» puedes ver cada juego en marcha.",
    m1: "Abrir y jugar", m1t: "Se juega en el navegador. Los alumnos no necesitan correo ni cuenta en internet.",
    m2: "Tu clase, en cada juego", m2t: "Desde el menú de maestros de cada juego creas tu clase y ves cómo va cada alumno. En casi todos, los alumnos entregan su progreso por Google Classroom.",
    m3: "El progreso se queda en el Chromebook", m3t: "Se guarda en el navegador de cada ordenador. No hay un servidor con datos de los alumnos.",
    m4: "Guías con estándares y actividades",
    pie: "Lizzy Games. Juegos hechos por Xavi, maestro en San Francisco, con la ayuda de Claude. La licencia de cada juego está en su ficha.",
    qrweb: "Llévate los juegos", qrjuego: "Ábrelo en otro dispositivo",
    temas: "Temas", curso: "Curso", idiomas: "Idiomas", estandares: "Common Core", licencia: "Licencia", guia: "Guía para maestros", filtrar: "Filtrar por tema"
  },
  en: {
    intro: "Math games for the classroom, made by a San Francisco teacher. They're free and run on Chromebooks with nothing to install.",
    maestros: "For teachers", todos: "All", mas: "See more", cerrar: "Close", hueco: "The next game goes here", lema: "Pick your game off the wall", pasa: "Hover over a panel to see the game in action.", toca: "Tap “See more” to watch each game in action.",
    m1: "Open and play", m1t: "Everything runs in the browser. Students don't need an email or an online account.",
    m2: "Your class, in every game", m2t: "Use each game's teacher menu to create your class and see how each student is doing. In most of them, students hand in their progress through Google Classroom.",
    m3: "Progress stays on the Chromebook", m3t: "It's saved in each computer's browser. There is no server holding student data.",
    m4: "Guides with standards and activities",
    pie: "Lizzy Games. Made by Xavi, a teacher in San Francisco, with help from Claude. Each game's license is listed on its page.",
    qrweb: "Take the games with you", qrjuego: "Open it on another device",
    temas: "Topics", curso: "Grade", idiomas: "Languages", estandares: "Common Core", licencia: "License", guia: "Teacher guide", filtrar: "Filter by topic"
  }
};
const $ = (s, d = document) => d.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const guarda = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };

let idioma = guarda("lizzy-idioma") || (/^(es|ca|gl|eu)/i.test(navigator.language || "") ? "es" : "en");
const filtro = {};                       // tema elegido en cada sección
const t = k => T[idioma][k];
const tr = o => o == null ? "" : typeof o === "string" ? o : o[idioma] || o.es || o.en;
const conRaton = matchMedia("(hover:hover)").matches;
const visibles = SECCIONES.filter(s => s.items.length);
const todos = visibles.flatMap(s => s.items.map(j => ({ j, s })));
function qr(url) {
  const q = qrcode(0, "M"); q.addData(url); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}

/* Columnas: que el array salga exacto si se puede (6 = 2 × 3); si no, lo que sobra se suma (7 = 2 × 3 + 1). */
function columnas(n, max) {
  if (n <= max) return n === 4 ? 2 : n;
  for (let c = max; c > 1; c--) if (n % c === 0 && n / c <= c + 1) return c;
  return max;
}
const maximo = () => innerWidth > 1240 ? 4 : innerWidth > 960 ? 3 : innerWidth > 640 ? 2 : 1;

/* Cada viñeta tiene los bordes un poco torcidos, y los de dos vecinas van siempre paralelos, como en un cómic. */
function bordes(i, c) {
  const col = i % c, fila = Math.floor(i / c), d = c > 1 ? 16 : 0, inclina = k => (k + fila) % 2 ? 1 : -1;
  let [ai, bi, ad, bd] = [0, 0, 0, 0];                       // arriba y abajo, a la izquierda y a la derecha
  if (col > 0) inclina(col) > 0 ? ai = d : bi = d;
  if (col < c - 1) inclina(col + 1) > 0 ? bd = d : ad = d;
  const y = i % 2 ? [0, 7, 0, 5] : [6, 0, 6, 0];
  return `--forma:polygon(${ai}px ${y[0]}px,calc(100% - ${ad}px) ${y[1]}px,calc(100% - ${bd}px) calc(100% - ${y[2]}px),${bi}px calc(100% - ${y[3]}px))`;
}

function tarjeta(j, s, i, c) {
  return `<article class="juego${i % 2 ? " der" : ""}" style="${bordes(i, c)};view-transition-name:v-${esc(j.id)}">
    <a class="vineta" href="${esc(tr(j.enlace))}" aria-label="${esc(tr(s.boton))}: ${esc(tr(j.nombre))}"><span class="foto">${j.imagen ? `<img src="${esc(j.imagen)}" alt="" width="900" height="900">` : ""}${j.avance ? `<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="${esc(j.avance)}"></video>` : ""}</span></a>
    <div class="pie"><h3>${esc(tr(j.nombre))}</h3><p>${esc(tr(j.frase))}</p>
    <div class="botones"><a class="b si" href="${esc(tr(j.enlace))}">${esc(tr(s.boton))}</a>
    <a class="b" href="#${esc(j.id)}" aria-label="${esc(t("mas"))}: ${esc(tr(j.nombre))}">${esc(t("mas"))}</a></div></div></article>`;
}

function pintaSeccion(s) {
  const caja = document.getElementById("s-" + s.id), tema = filtro[s.id];
  const lista = s.items.filter(j => !tema || (j.temas || []).includes(tema));
  const n = lista.length, tope = maximo(), max = Math.min(tope, tope === 4 && s.items.length < 8 ? 3 : tope);
  const c = max === 1 ? 1 : columnas(n, max), filas = Math.floor(n / c), resto = n % c;
  const temas = Object.keys(TEMAS).filter(k => s.items.some(j => (j.temas || []).includes(k)));
  let g = lista.map((j, i) => tarjeta(j, s, i, c)).join("");
  if (resto && !tema) g += `<div class="hueco" style="grid-column:span ${c - resto}"><svg viewBox="0 0 200 190" aria-hidden="true"><use href="#mando"/></svg><p>${esc(tr(s.hueco) || t("hueco"))}</p></div>`;
  const u = tr(s.unidad)[n === 1 ? 0 : 1];
  const foco = caja.contains(document.activeElement) ? document.activeElement.dataset.tema : undefined;
  caja.innerHTML = `<div class="barra">${visibles.length > 1 ? `<h2>${esc(tr(s.nombre))}</h2>` : ""}
    <div class="filtros" role="group" aria-label="${esc(t("filtrar"))}">${temas.length > 1 ? ["", ...temas].map(k =>
      `<button data-tema="${k}" aria-pressed="${(tema || "") === k}">${esc(k ? tr(TEMAS[k]) : t("todos"))}</button>`).join("") : ""}</div>
    <p class="cuenta" role="status">${filas} × ${c}${resto ? ` + ${resto}` : ""} = ${n} ${esc(u)}</p></div>
    <div class="tira" style="--c:${c};--max:${max}">${g}</div>`;
  if (conRaton) caja.querySelectorAll("video").forEach(v => { v.preload = "auto"; v.src = v.dataset.src; });
  if (foco !== undefined) caja.querySelector(`[data-tema="${foco}"]`)?.focus();
}

function pinta() {
  document.documentElement.lang = idioma;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll("[data-idioma]").forEach(b => b.setAttribute("aria-pressed", b.dataset.idioma === idioma));
  $("#enlaces").innerHTML = visibles.length > 1 ? visibles.map(s => `<a href="#s-${esc(s.id)}">${esc(tr(s.nombre))}</a>`).join("") : "";
  $("#enlaces").hidden = visibles.length < 2;
  visibles.forEach(pintaSeccion);
  const guias = todos.filter(x => x.j.guia);
  $("#guias").hidden = !guias.length;
  $("#guias ul").innerHTML = guias.map(x => `<li><a href="${esc(x.j.guia)}">${esc(tr(x.j.nombre))}</a></li>`).join("");
  const propia = /github\.io$/.test(location.hostname) ? location.origin + location.pathname.replace(/index\.html$/, "") : WEB;
  $("#qrweb").innerHTML = qr(propia) + `<b>${esc(t("qrweb"))}</b><span>${esc(propia.replace(/^https?:\/\/|\/$/g, "")).replace(/\//g, "/<wbr>")}</span>`;
}

/* Ficha de cada juego: se abre con #nombre-del-juego, así que también se puede compartir ese enlace. */
const ficha = $("#ficha");
function abreFicha() {
  const x = todos.find(x => "#" + x.j.id === location.hash);
  if (!x) { if (ficha.open) ficha.close(); return; }
  const { j, s } = x, url = tr(j.enlace);
  const datos = [["temas", (j.temas || []).map(k => tr(TEMAS[k])).join(", ")], ["curso", tr(j.curso)], ["idiomas", tr(j.idiomas)], ["estandares", tr(j.estandares)], ["licencia", tr(j.licencia)]].filter(d => d[1]);
  ficha.innerHTML = `<div class="franja"><h2 id="fichaNombre">${esc(tr(j.nombre))}</h2><button class="b" data-cerrar>${esc(t("cerrar"))}</button></div>
    <div class="ficha"><div class="medio${j.video ? "" : " dos"}">${j.video ? `<video controls muted playsinline preload="metadata" src="${esc(tr(j.video))}"></video>` : (j.imagen ? `<img src="${esc(j.imagen)}" alt="">` : "") + (j.avance ? `<video controls autoplay muted loop playsinline src="${esc(j.avance)}"></video>` : "")}</div>
    <div><p class="texto">${esc(tr(j.texto) || tr(j.frase))}</p>
    <dl class="datos">${datos.map(d => `<dt>${esc(t(d[0]))}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
    <div class="botones"><a class="b si" href="${esc(url)}">${esc(tr(s.boton))}</a>${j.guia ? `<a class="b" href="${esc(j.guia)}">${esc(t("guia"))}</a>` : ""}</div></div>
    <div class="qr">${qr(url)}<b>${esc(t("qrjuego"))}</b></div></div>`;
  if (!ficha.open) ficha.showModal();
  ficha.scrollTop = 0;
}
ficha.addEventListener("click", e => { if (e.target === ficha || e.target.closest("[data-cerrar]")) ficha.close(); });
ficha.addEventListener("close", () => {
  const id = location.hash.slice(1);
  ficha.querySelectorAll("video").forEach(v => v.pause());
  if (todos.some(x => x.j.id === id)) { history.replaceState(null, "", location.pathname + location.search); document.querySelector(`.juego a[href="#${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); }
});
addEventListener("hashchange", abreFicha);

document.addEventListener("click", e => {
  const m = e.target.closest('.juego a[href^="#"]');
  if (m) { e.preventDefault(); if (location.hash === m.hash) abreFicha(); else location.hash = m.hash; return; }
  const i = e.target.closest("[data-idioma]");
  if (i) { idioma = i.dataset.idioma; guarda("lizzy-idioma", idioma); pinta(); return; }
  const f = e.target.closest("[data-tema]");
  if (f) {
    const s = visibles.find(s => f.closest("#s-" + s.id)), cambia = () => { filtro[s.id] = f.dataset.tema; pintaSeccion(s); };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches) document.startViewTransition(cambia); else cambia();
  }
});

/* Avance: al pasar el ratón (o llegar con el tabulador) la viñeta enseña el juego en marcha. */
function avance(a, si) {
  const v = a.querySelector("video"); if (!v) return;
  if (!si) { a.classList.remove("ver"); v.pause(); return; }
  if (!v.src) v.src = v.dataset.src;
  v.currentTime = 0;
  v.play().then(() => a.matches(":hover,:focus-within") ? a.classList.add("ver") : v.pause()).catch(() => {});
}
for (const [ev, si] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]])
  $("#secciones").addEventListener(ev, e => {
    if (e.pointerType === "touch") return;
    const a = e.target.closest(".juego");
    if (a && !a.contains(e.relatedTarget)) avance(a, si);
  });

$("#secciones").innerHTML = visibles.map(s => `<section class="seccion" id="s-${esc(s.id)}"></section>`).join("");
pinta();
let antes = maximo();
addEventListener("resize", () => { if (maximo() !== antes) { antes = maximo(); visibles.forEach(pintaSeccion); } });
abreFicha();
}
