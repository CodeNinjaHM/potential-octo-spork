/* Small movements: the nav dot, the cursor and the hero dot. The site works fully without this file. */
{
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const nav = document.querySelector(".nav"), links = [...nav.querySelectorAll("a")], page = document.body.dataset.page;
const spots = (cls, n) => Array.from({ length: n }, () => { const s = document.createElement("span"); s.className = cls; s.setAttribute("aria-hidden", "true"); return s; });

/* ---- Nav dot: dips under the line and comes up beneath the next link, with a fading trail ---- */
const JUMP = 400, [dot] = spots("nav-dot", 1), trail = spots("nav-dot tail", 6);
nav.append(...trail, dot);
const home = links.find(a => a.getAttribute("aria-current")) || links[0];
let here = home, x = 0, y = 0, raf = 0, held = 0;
const under = a => [a.offsetLeft + a.offsetWidth / 2, a.offsetTop + a.offsetHeight - 6];
const put = (el, px, py, s = 1) => { el.style.transform = `translate(${px}px,${py}px) scale(${s})`; };
const mark = a => { here = a; links.forEach(l => l === a ? l.setAttribute("aria-current", a === home ? "page" : "location") : l.removeAttribute("aria-current")); };
const settle = () => { cancelAnimationFrame(raf); [x, y] = under(here); put(dot, x, y); trail.forEach(t => { t.style.opacity = 0; }); };
const jump = (a, done) => {
  if (a === here || calm.matches) { mark(a); settle(); done?.(); return; }
  cancelAnimationFrame(raf); mark(a);
  const x0 = x, y0 = y, [x1, y1] = under(a), dip = Math.min(15, 9 + Math.abs(x1 - x0) * .05), t0 = performance.now();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
  const at = t => { const e = ease(Math.min(1, Math.max(0, t))); return [x0 + (x1 - x0) * e, y0 + (y1 - y0) * e + Math.sin(Math.PI * e) * dip]; };
  const step = now => {
    const t = (now - t0) / JUMP;
    [x, y] = at(t); put(dot, x, y);
    trail.forEach((s, i) => { put(s, ...at(t - (i + 1) * .04), 1 - (i + 1) * .1); s.style.opacity = t < 1 ? .55 - i * .08 : 0; });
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
const follow = () => { if (performance.now() > held && current() !== here) jump(current()); };
addEventListener("scroll", () => { if (held > performance.now()) held = performance.now() + 140; follow(); }, { passive: true });
let checks; addEventListener("scroll", () => { clearTimeout(checks); checks = setTimeout(follow, 180); }, { passive: true });

let go = null;
nav.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a || a === go || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(a.href), same = url.pathname === location.pathname;
  if (same) {
    /* hold still while the page scrolls past other sections */
    held = performance.now() + 500;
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

/* ---- Cursor: a red dot pulling five beads on elastic. Mouse only. ---- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const beads = spots("bead", calm.matches ? 1 : 6), pos = beads.map(() => [0, 0]);
  beads.forEach((b, i) => { b.style.width = b.style.height = `${9 - i}px`; b.style.margin = `${(i - 9) / 2}px`; });
  document.body.append(...beads.slice().reverse());
  let mx = 0, my = 0, live = false, big = false, size = 1, last = 0, run = 0;
  const tick = now => {
    const dt = Math.min(40, now - last); last = now;
    let moving = 0;
    size += ((big ? 1.9 : 1) - size) * (1 - Math.exp(-dt / 60));
    pos.forEach((p, i) => {
      const [tx, ty] = i ? pos[i - 1] : [mx, my], k = i ? 1 - Math.exp(-dt / (14 + i * 7)) : 1;
      p[0] += (tx - p[0]) * k; p[1] += (ty - p[1]) * k;
      moving = Math.max(moving, Math.abs(tx - p[0]), Math.abs(ty - p[1]));
      put(beads[i], p[0], p[1], i ? 1 : size);
    });
    run = moving > .1 || Math.abs((big ? 1.9 : 1) - size) > .01 ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(tick); } };
  const show = on => { live = on; document.documentElement.classList.toggle("cursor-on", on); };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") { show(false); return; }
    mx = e.clientX; my = e.clientY; big = !!e.target.closest?.(".card");
    if (!live) { pos.forEach(p => { p[0] = mx; p[1] = my; }); show(true); }
    wake();
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => show(false));
}
}
