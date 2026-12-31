/* Home loader: two strands of red dots twist, gather into one, and that dot opens the page
   like an iris while it travels to the dot in the name. Full on arrival (2.5s), short when
   returning to Home (1s). Any click, key or scroll skips ahead. The <head> of index.html
   adds the "loading" class that hides the page until this starts. */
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

  const PER = 7, TWIST = brief ? 0 : 1250, JOIN = brief ? 0 : 400, OPEN = 850, POP = brief ? 180 : 0;
  const unit = v => Math.min(1, Math.max(0, v)), soft = v => v * v * (3 - 2 * v), late = v => 1 - (1 - v) ** 3;
  const disc = (x, y, r, fill) => { pen.fillStyle = fill; pen.beginPath(); pen.arc(x, y, Math.max(0, r), 0, 7); pen.fill(); };
  /* blush at the back of the twist, full red at the front */
  const tint = k => `rgb(${236 - 33 * k},${178 - 120 * k},${165 - 127 * k})`;
  const paper = () => { pen.clearRect(0, 0, w, h); pen.fillStyle = "#F3EEE4"; pen.fillRect(0, 0, w, h); };

  let start = 0, end = null, skip = false;
  const hurry = e => { skip = true; if (e.cancelable && /wheel|touchmove/.test(e.type)) e.preventDefault(); };
  const inputs = ["wheel", "touchmove", "pointerdown", "keydown"];
  inputs.forEach(n => addEventListener(n, hurry, { passive: false }));

  const frame = now => {
    start ||= now;
    const gathered = TWIST + JOIN;
    if (skip && now - start < TWIST) start = now - TWIST;
    const t = now - start, big = Math.min(10, w * .024), one = big * 1.2;
    paper();
    if (t < gathered) {
      const g = soft(unit((t - TWIST) / JOIN)), wide = Math.min(330, w * .6), tall = Math.min(40, w * .075), grow = late(unit(t / 250));
      Array.from({ length: PER * 2 }, (_, n) => {
        const col = n % PER, turn = t / 175 + col * .78 + (n < PER ? 0 : Math.PI), front = (1 + Math.cos(turn)) / 2;
        return { front, x: w / 2 + (col / (PER - 1) - .5) * wide * (1 - g), y: h / 2 + Math.sin(turn) * tall * (1 - g), r: (big * (.35 + .65 * front) * (1 - g) + one * g) * grow, c: front + (1 - front) * g };
      }).sort((a, b) => a.front - b.front).forEach(d => disc(d.x, d.y, d.r, tint(d.c)));
    } else {
      if (!end) {
        const d = goal.getBoundingClientRect(), n = name.getBoundingClientRect();
        end = { x: d.x + d.width / 2, y: d.y + d.height / 2, r: d.width / 2 };
        name.style.transformOrigin = `${end.x - n.x}px ${end.y - n.y}px`;
      }
      const from = brief ? end : { x: w / 2, y: h / 2, r: one }, k = unit((t - gathered - POP) / OPEN), m = soft(k);
      if (t >= gathered + POP) root.classList.add("iris");
      const x = from.x + (end.x - from.x) * m, y = from.y + (end.y - from.y) * m;
      pen.globalCompositeOperation = "destination-out";
      disc(x, y, late(k) ** 1.4 * Math.hypot(w, h) * 1.1, "#000");
      pen.globalCompositeOperation = "source-over";
      disc(x, y, (from.r + (end.r - from.r) * m) * (POP ? late(unit((t - gathered) / POP)) : 1), tint(1));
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
