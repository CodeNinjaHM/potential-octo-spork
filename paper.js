/* Cut paper: the ridges, section edges and drawn covers. Loaded before site.js and loader.js. */
window.PAPER = (() => {
  /* Back to front. at: height in the loader, rest: height in the hero (share of the screen) */
  const ridges = [
    { at: .60, rest: .75, tall: .055, waves: 1.3, off: .4, fill: "#B4C9D5" },
    { at: .70, rest: .82, tall: .06, waves: 1.7, off: 2.1, fill: "#6F8D9D" },
    { at: .82, rest: .89, tall: .05, waves: 1.1, off: 4.4, fill: "#2B4654" },
    { at: .94, rest: .935, tall: .022, waves: 1.5, off: 1.2, fill: "#13222B" },
  ];
  const wave = (f, { waves, off }) => { const a = f * Math.PI * 2 * waves + off; return Math.sin(a) + .45 * Math.sin(a * 2.3 + off) + .16 * Math.sin(a * 6.1); };
  /* points of a ridge's top edge; k slides it from its loader height (0) to its hero height (1) */
  const line = (r, w, h, k = 1, from = 0, to = 1) => Array.from({ length: 71 }, (_, i) => {
    const f = from + (to - from) * i / 70;
    return [f * w, h * (r.at + (r.rest - r.at) * k) - wave(f, r) * Math.min(h, w) * r.tall];
  });
  const d = pts => "M" + pts.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L");

  /* The hero landscape, redrawn to fit the screen */
  const land = box => {
    const draw = () => {
      const w = box.clientWidth, h = box.clientHeight;
      box.innerHTML = ridges.map((r, i) => `<svg class="sheet" style="--d:${(4 - i) * 5}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><path fill="${r.fill}" d="${d(line(r, w, h, 1, -.04, 1.04))}V${h + 60}H${-.04 * w}Z"/></svg>`).join("");
    };
    draw(); addEventListener("resize", draw);
  };

  /* A layered edge along the top of a section; the last colour is the section's own */
  const edge = (fills, seed = 0, cls = "") => `<div class="edge ${cls}" aria-hidden="true">${fills.map((fill, i) => {
    const r = { waves: 1.2 + (i * .37 + seed * .21) % .8, off: seed * 1.7 + i * 2.3 }, base = 46 + i * (84 / Math.max(1, fills.length - 1)), tall = 20;
    const pts = Array.from({ length: 71 }, (_, n) => [n / 70 * 1440, base - wave(n / 70, r) * tall]);
    return `<svg class="sheet" style="--i:${i}" viewBox="0 0 1440 170" preserveAspectRatio="none"><path fill="${fill}" d="${d(pts)}V${i === fills.length - 1 ? 172 : 260}H0Z"/></svg>`;
  }).join("")}</div>`;

  /* The same, standing upright: sheets laid over the left of a photo */
  const side = fills => `<div class="side" aria-hidden="true">${fills.map((fill, i) => {
    const r = { waves: 1.1 + i * .3, off: i * 2.1 + .8 }, pts = Array.from({ length: 71 }, (_, n) => [230 - i * 62 + wave(n / 70, r) * 17, n / 70 * 1000]);
    return `<svg class="sheet" viewBox="0 0 300 1000" preserveAspectRatio="none"><path fill="${fill}" d="${d(pts)}H-40V0Z"/></svg>`;
  }).join("")}</div>`;

  /* ---- Drawn covers, 1200 x 800. Each layer is one sheet: a soft shadow and a slightly uneven cut ---- */
  const FILTER = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="cut" x="-10%" y="-15%" width="120%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" result="p"/><feDropShadow in="p" dx="0" dy="7" stdDeviation="8" flood-color="#0B1820" flood-opacity=".42"/></filter></svg>`;
  const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const sheets = list => list.map((s, i) => `<g class="layer" style="--k:${i}" filter="url(#cut)">${s}</g>`).join("");
  const band = (base, tall, waves, off, fill) => `<path fill="${fill}" d="${d(Array.from({ length: 61 }, (_, i) => [-80 + i / 60 * 1360, base - wave(i / 60, { waves, off }) * tall]))}V960H-80Z"/>`;
  const blob = (r, off, fill) => `<path fill="${fill}" d="${d(Array.from({ length: 72 }, (_, i) => { const a = i / 72 * Math.PI * 2, q = r * (1 + .09 * Math.sin(a * 3 + off) + .05 * Math.sin(a * 5 - off)); return [600 + Math.cos(a) * q * 1.25, 400 + Math.sin(a) * q]; }))}Z"/>`;
  const leaf = (x, y, len, turn, fill) => `<path fill="${fill}" transform="translate(${x} ${y}) rotate(${turn})" d="M0 0C${len * .3} ${-len * .34} ${len * .75} ${-len * .26} ${len} 0C${len * .75} ${len * .26} ${len * .3} ${len * .34} 0 0Z"/>`;
  const sprig = (x, y, tall, lean, fill) => `<g transform="rotate(${lean} ${x} ${y})"><rect x="${x - 5}" y="${y - tall}" width="10" height="${tall}" rx="5" fill="${fill}"/>${Array.from({ length: 6 }, (_, i) => { const at = y - tall * (.2 + i * .13), l = (190 - i * 19) * tall / 720; return leaf(x, at, l, -32, fill) + leaf(x, at, l, -148, fill); }).join("")}${leaf(x, y - tall + 14, tall / 6, -90, fill)}</g>`;
  const art = {
    hills: (a, b, c) => sheets([`<circle cx="655" cy="265" r="112" fill="${c}"/>`, ...[.28, .52, .76, 1].map((t, i) => band(400 + i * 76, 46 - i * 4, 1.1 + i * .22, i * 2.2 + .6, mix(a, b, t)))]),
    depth: (a, b, c) => sheets([...[370, 300, 232, 166].map((r, i) => blob(r, i * .7, mix(a, b, .25 + i * .25))), `<circle cx="600" cy="400" r="78" fill="${c}"/>`]),
    sea: (a, b, c) => sheets([`<circle cx="560" cy="250" r="125" fill="${c}"/>`, ...[.2, .4, .6, .8, 1].map((t, i) => `<path fill="${mix(a, b, t)}" d="M${-160 + i * 47} ${345 + i * 92}${"q60 -62 120 0t120 0".repeat(6)}V960H-200Z"/>`)]),
    leaves: (a, b, c) => sheets([`<circle cx="620" cy="330" r="215" fill="${mix(a, c, .55)}"/>`, sprig(270, 900, 720, -9, mix(a, b, .55)) + sprig(960, 900, 700, 10, mix(a, b, .55)), sprig(600, 880, 690, 3, b), sprig(430, 940, 440, -16, c) + sprig(800, 940, 420, 18, c)]),
    rays: (a, b, c) => sheets([`<g fill="${mix(a, c, .45)}">${Array.from({ length: 18 }, (_, i) => `<path transform="rotate(${i * 20} 600 440)" d="M600 440L560 -520H640Z"/>`).join("")}</g>`, `<circle cx="600" cy="440" r="185" fill="${c}"/>`, band(520, 26, 1.2, 1, mix(a, b, .55)), band(630, 30, 1.5, 3, b)]),
    shapes: (a, b, c) => { const g = [[], []]; Array.from({ length: 24 }, (_, i) => { const x = i % 6 * 200, y = (i / 6 | 0) * 200, r = i * 7 % 4; g[r && r < 3 ? 0 : 1].push(r === 3 ? `<circle cx="${x + 100}" cy="${y + 100}" r="60"/>` : `<path d="M14 14H186A172 172 0 0 1 14 186Z" transform="translate(${x} ${y}) rotate(${(r + i) * 90} 100 100)"/>`); }); return sheets(g.map((s, i) => `<g fill="${[b, c][i]}">${s.join("")}</g>`)); },
  };
  const cover = (name, [a, b, c]) => `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="${a}"/>${(art[name] || art.hills)(a, b, c)}</svg>`;

  return { ridges, line, land, edge, side, cover, FILTER };
})();
