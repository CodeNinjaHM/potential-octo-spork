/* Home loader: the sun comes up behind three ridges, then opens the page like an iris while it
   travels to the dot in the name. Full on arrival (2.5s), short when returning to Home (1s).
   Any click, key or scroll skips ahead. The <head> of index.html adds the "loading" class that
   hides the page until this starts. */
{
const root = document.documentElement;
const play = () => {
  const goal = document.querySelector(".hero a.dot"), name = document.querySelector(".hero .lockup");
  let brief = false;
  try {
    brief = !!sessionStorage.getItem("entered") && performance.getEntriesByType("navigation")[0]?.type !== "reload";
    sessionStorage.setItem("entered", "1");
  } catch { /* storage blocked: play the full one */ }
  if (!goal || (brief && matchMedia("(max-width:700px),(hover:none)").matches)) return;

  const pen = document.createElement("canvas").getContext("2d"), veil = pen.canvas;
  veil.className = "veil"; veil.setAttribute("aria-hidden", "true"); document.body.append(veil);
  let w, h;
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = veil.clientWidth; h = veil.clientHeight; veil.width = w * d; veil.height = h * d; pen.setTransform(d, 0, 0, d, 0, 0); };
  fit(); addEventListener("resize", fit);

  const RISE = brief ? 0 : 1600, OPEN = 850, POP = brief ? 180 : 0;
  const unit = v => Math.min(1, Math.max(0, v)), soft = v => v * v * (3 - 2 * v), late = v => 1 - (1 - v) ** 3;
  const disc = (x, y, r, fill) => { pen.fillStyle = fill; pen.beginPath(); pen.arc(x, y, Math.max(0, r), 0, 7); pen.fill(); };
  const SUN = "#F2991F", PAPER = "#EEF1EE";
  /* [height on screen, wave height, waves across, offset, colour], back to front */
  const RIDGES = [[.60, .055, 1.3, .4, "#B4C9D5"], [.70, .06, 1.7, 2.1, "#6F8D9D"], [.82, .05, 1.1, 4.4, "#2B4654"]];
  const ridge = ([at, tall, waves, off, fill], drop) => {
    pen.fillStyle = fill; pen.beginPath(); pen.moveTo(0, h);
    for (let i = 0; i <= 60; i++) {
      const a = i / 60 * Math.PI * 2 * waves + off;
      pen.lineTo(i / 60 * w, h * (at + drop) - (Math.sin(a) + .45 * Math.sin(a * 2.3 + off) + .16 * Math.sin(a * 6.1)) * Math.min(h, w) * tall);
    }
    pen.lineTo(w, h); pen.fill();
  };
  const paper = () => { pen.clearRect(0, 0, w, h); pen.fillStyle = PAPER; pen.fillRect(0, 0, w, h); };
  const glow = (x, y, k) => {
    const g = pen.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * .5);
    g.addColorStop(0, `rgba(250,205,146,${.85 * k})`); g.addColorStop(1, "rgba(250,205,146,0)");
    pen.fillStyle = g; pen.fillRect(0, 0, w, h);
  };

  let start = 0, end = null, skip = false;
  const hurry = e => { skip = true; if (e.cancelable && /wheel|touchmove/.test(e.type)) e.preventDefault(); };
  const inputs = ["wheel", "touchmove", "pointerdown", "keydown"];
  inputs.forEach(n => addEventListener(n, hurry, { passive: false }));

  const frame = now => {
    start ||= now;
    const gathered = RISE;
    if (skip && !end && now - start < RISE - 250) start = now - (RISE - 250);
    const t = now - start, one = Math.min(38, w * .07), peak = h * .38;
    paper();
    if (t < gathered) {
      const up = late(unit((t - 200) / (RISE - 300))), low = h + one * 2, y = low + (peak - low) * up;
      glow(w / 2, y, up);
      disc(w / 2, y, one, SUN);
      RIDGES.forEach((r, i) => ridge(r, .5 * (1 - late(unit((t - i * 90) / 700)))));
    } else {
      if (!end) {
        const d = goal.getBoundingClientRect(), n = name.getBoundingClientRect();
        end = { x: d.x + d.width / 2, y: d.y + d.height / 2, r: d.width / 2 };
        name.style.transformOrigin = `${end.x - n.x}px ${end.y - n.y}px`;
      }
      const from = brief ? end : { x: w / 2, y: peak, r: one }, k = unit((t - gathered - POP) / OPEN), m = soft(k);
      if (t >= gathered + POP) root.classList.add("iris");
      const x = from.x + (end.x - from.x) * m, y = from.y + (end.y - from.y) * m;
      if (!brief) { glow(from.x, from.y, 1 - m); RIDGES.forEach(r => ridge(r, .5 * m)); }
      pen.globalCompositeOperation = "destination-out";
      disc(x, y, late(k) ** 1.4 * Math.hypot(w, h) * 1.1, "#000");
      pen.globalCompositeOperation = "source-over";
      disc(x, y, (from.r + (end.r - from.r) * m) * (POP ? late(unit((t - gathered) / POP)) : 1), SUN);
      if (k === 1) {
        veil.remove(); root.classList.remove("iris", "waiting"); root.classList.add("entered");
        removeEventListener("resize", fit); inputs.forEach(n => removeEventListener(n, hurry));
        return;
      }
    }
    requestAnimationFrame(frame);
  };
  root.classList.add("waiting");
  scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(frame);
};
if (root.classList.contains("loading")) play();
root.classList.remove("loading");
}
