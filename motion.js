/* Small movements: the nav sun and the light under the pointer. The site works fully without this file. */
{
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const nav = document.querySelector(".nav"), links = [...nav.querySelectorAll("a")], page = document.body.dataset.page;

/* ---- Nav sun: rises off one link, glows at the top of its arc, sets over the next ---- */
const JUMP = 460, dot = document.createElement("span");
dot.className = "nav-dot"; dot.setAttribute("aria-hidden", "true"); nav.append(dot);
const home = links.find(a => a.getAttribute("aria-current")) || links[0];
let here = home, x = 0, y = 0, raf = 0, bound = null, limit = 0;
const under = a => [a.offsetLeft + a.offsetWidth / 2, a.offsetTop + 5];
const put = (el, px, py, s = 1) => { el.style.transform = `translate(${px}px,${py}px) scale(${s})`; };
const mark = a => { here = a; links.forEach(l => l === a ? l.setAttribute("aria-current", a === home ? "page" : "location") : l.removeAttribute("aria-current")); };
const settle = () => { cancelAnimationFrame(raf); [x, y] = under(here); put(dot, x, y); dot.style.setProperty("--glow", 0); };
const jump = (a, done) => {
  if (a === here || calm.matches) { mark(a); settle(); done?.(); return; }
  cancelAnimationFrame(raf); mark(a);
  const x0 = x, y0 = y, [x1, y1] = under(a), rise = Math.min(11, 7 + Math.abs(x1 - x0) * .03), t0 = performance.now();
  const step = now => {
    const t = Math.min(1, Math.max(0, (now - t0) / JUMP)), e = t * t * (3 - 2 * t), up = Math.sin(Math.PI * e);
    x = x0 + (x1 - x0) * e; y = y0 + (y1 - y0) * e - up * rise;
    put(dot, x, y, 1 + up * .35); dot.style.setProperty("--glow", up);
    if (t < 1) raf = requestAnimationFrame(step); else { settle(); done?.(); }
  };
  raf = requestAnimationFrame(step);
};

/* On one page the dot follows the scroll */
const byName = i => links[i];
const current = () => {
  const reached = id => { const s = document.getElementById(id); return s && s.getBoundingClientRect().top < innerHeight * .5; };
  if (reached("contact")) return byName(3);
  return page === "home" && reached("work") ? byName(1) : home;
};
/* After a click, ignore the sections scrolled past until the chosen one is reached */
const free = () => { bound = null; clearTimeout(limit); };
const follow = () => { const c = current(); if (c === bound) free(); if (!bound && c !== here) jump(c); };
addEventListener("scroll", follow, { passive: true });
["wheel", "touchmove", "keydown"].forEach(n => addEventListener(n, free, { passive: true }));
let go = null;
nav.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a || a === go || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(a.href), same = url.pathname === location.pathname;
  if (same) {
    free(); bound = a; limit = setTimeout(() => { free(); follow(); }, 2500);
    if (!url.hash) { e.preventDefault(); scrollTo({ top: 0 }); }
    jump(a);
  } else if (!calm.matches && a !== here) {
    /* land first, then change page */
    e.preventDefault();
    jump(a, () => { go = a; a.click(); go = null; });
  }
});
/* Back button: the browser may restore the page with the dot already moved */
addEventListener("pageshow", e => { if (e.persisted) { mark(current()); settle(); } });
addEventListener("resize", settle);
mark(current()); settle(); document.fonts?.ready.then(settle);

/* ---- Hero sheets slide at different depths as you scroll ---- */
const land = document.querySelector(".land");
if (land && !calm.matches) addEventListener("scroll", () => { if (scrollY < innerHeight) land.style.setProperty("--sy", (scrollY / innerHeight).toFixed(3)); }, { passive: true });

/* ---- Light: a warm glow drifts after the pointer, and the hero's sun leans towards it. Mouse only. ---- */
if (!calm.matches && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const light = document.createElement("div"), hero = document.querySelector(".haze");
  light.className = "light"; light.setAttribute("aria-hidden", "true"); document.body.append(light);
  let tx = 0, ty = 0, lx = 0, ly = 0, on = false, last = 0, run = 0;
  const drift = now => {
    const k = 1 - Math.exp(-Math.min(40, now - last) / 130); last = now;
    lx += (tx - lx) * k; ly += (ty - ly) * k;
    put(light, lx, ly);
    if (hero && scrollY < innerHeight) { hero.style.setProperty("--dx", (lx / innerWidth * 2 - 1).toFixed(3)); hero.style.setProperty("--dy", (ly / innerHeight * 2 - 1).toFixed(3)); }
    run = Math.hypot(tx - lx, ty - ly) > .3 ? requestAnimationFrame(drift) : 0;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX; ty = e.clientY;
    if (!on) { on = true; lx = tx; ly = ty; light.classList.add("on"); }
    if (!run) { last = performance.now(); run = requestAnimationFrame(drift); }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { on = false; light.classList.remove("on"); });
}
}
