{
const S = window.SITE, $ = q => document.querySelector(q);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rich = s => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
const roll = s => `<span class="roll" role="text" aria-label="${esc(s)}">${[...s].map((c, i) => `<i aria-hidden="true" style="--i:${i}" data-c="${esc(c)}"></i>`).join("")}</span>`;
const DOT = '<span class="dot"></span>', DOT_LINK = '<a class="dot" href="#contact" tabindex="-1" aria-hidden="true"></a>';
const lockup = (small, big, dot, tag = "div") => `<${tag} class="lockup"${dot ? ` style="--at:${+S.title.at};--small:${+S.title.size}"` : ""}><small>${esc(small)}</small> ${esc(big)}${dot ? (tag === "h1" ? DOT_LINK : DOT) : ""}</${tag}>`;
const projects = S.groups.flatMap(g => g.projects);
const page = document.body.dataset.page;

/* Drawn covers, used until a project has an image */
const ART = {
  orbit: (b, c) => `<circle cx="600" cy="400" r="330" fill="none" stroke="${b}" stroke-width="3"/><circle cx="600" cy="400" r="225" fill="none" stroke="${b}" stroke-width="3"/><circle cx="600" cy="400" r="125" fill="${b}"/><circle cx="759" cy="241" r="44" fill="${c}"/><circle cx="395" cy="659" r="26" fill="${c}"/>`,
  tiles: (b, c) => Array.from({ length: 24 }, (_, i) => { const x = i % 6 * 200, y = (i / 6 | 0) * 200, r = i * 7 % 4;
    return r === 3 ? `<circle cx="${x + 100}" cy="${y + 100}" r="62" fill="${c}"/>` : `<path d="M0 0H200A200 200 0 0 1 0 200Z" fill="${r ? b : c}" transform="translate(${x} ${y}) rotate(${r * 90 + i * 90} 100 100)"/>`; }).join(""),
  sun: (b, c) => `<circle cx="600" cy="470" r="230" fill="${c}"/><rect y="470" width="1200" height="330" fill="${b}"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${400 + i * 36}" y="${505 + i * 52}" width="${400 - i * 72}" height="16" rx="8" fill="${c}"/>`).join("")}`,
  hills: (b, c) => `<circle cx="690" cy="260" r="95" fill="${c}"/><path d="M0 520Q300 300 620 500T1200 420V800H0Z" fill="${b}" opacity=".55"/><path d="M0 640Q380 440 720 620T1200 570V800H0Z" fill="${b}"/>`,
  waves: (b, c) => Array.from({ length: 9 }, (_, i) => `<path d="M-50 ${60 + i * 90}q160 -110 325 0t325 0t325 0t325 0" fill="none" stroke="${i % 3 ? b : c}" stroke-width="${i % 3 ? 26 : 44}"/>`).join(""),
};
const cover = p => `<span class="cover">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">`
  : `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1200" height="800" fill="${esc(p.colors[0])}"/>${ART[p.art](esc(p.colors[1]), esc(p.colors[2]))}</svg>`}</span>`;

const connect = () => `<section class="connect haze-low" id="contact"><div class="wrap">
  ${lockup("Let’s", "Connect", false, "h2")}
  <div><div class="call">${S.callUrl ? `<a class="pill" href="${esc(S.callUrl)}">Book a call <span class="arrow">→</span></a>` : '<span class="pill" style="cursor:default">Book a call →</span>'}<span>${S.callUrl ? "A 30-minute intro chat" : "Add your booking link"}</span></div>
  ${[...S.links, { label: "Resume", text: S.resumeUrl ? "View my resume ↗" : "Add your resume", url: S.resumeUrl }].map(l => `<div class="row"><span>${esc(l.label)}</span>${l.url ? `<a href="${esc(l.url)}">${esc(l.text)}</a>` : `<b>${esc(l.text)}</b>`}</div>`).join("")}
  </div></div></section>`;
const footer = big => `<footer class="dark">${big ? `<div class="sign">${lockup(S.title.small, S.title.big, true)}</div>` : ""}
  <div class="wrap foot"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>${S.links.filter(l => l.url).map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(" · ")}</span><span><a href="#main" data-top>Back to top ↑</a></span></div></footer>`;

const home = () => `<section class="hero haze">
  <div style="position:relative">${lockup(S.title.small, S.title.big, true, "h1")}
  <div class="hello"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M8 92C60 92 96 60 96 6"/></svg><a href="#contact">say hello</a></div></div></section>
  <section class="opening dark"><picture><source type="image/webp" srcset="assets/portrait-640.webp 640w, assets/portrait-1200.webp 1200w" sizes="(max-width:700px) 100vw, 60vw"><img src="assets/portrait-1200.jpg" alt="${esc(S.name)} smiling outdoors, with mountains and a low sun behind" width="1200" height="1600"></picture>
  <div class="wrap"><p class="statement reveal">${rich(S.statement)}</p><p class="role reveal">${esc(S.role)}</p></div></section>
  <section class="work dark" id="work"><div class="wrap">${S.groups.map(g => `<div class="group"><h2 class="reveal">${esc(g.title).replace("&#38;", "<em>&amp;</em>")}</h2><div class="grid ${esc(g.layout)}">
  ${g.projects.map(p => `<a class="card reveal" href="project.html#${esc(p.slug)}">${cover(p)}<h3>${roll(p.title)}</h3><p>${esc(p.type)} <span class="arrow">→</span></p></a>`).join("")}</div></div>`).join("")}</div></section>
  ${connect()}${footer(true)}`;

const about = () => `<section class="about haze"><div class="wrap">
  <div class="portrait"><picture><source type="image/webp" srcset="assets/portrait-640.webp 640w, assets/portrait-1200.webp 1200w" sizes="440px"><img src="assets/portrait-640.jpg" alt="Portrait of ${esc(S.name)}" width="640" height="853"></picture>
  <div class="facts"><div class="tabs" role="tablist">${S.about.tabs.map((t, i) => `<button class="pill" role="tab" id="tab-${i}" aria-controls="fact" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(t.label)}</button>`).join("")}</div><p id="fact" role="tabpanel" aria-labelledby="tab-0">${esc(S.about.tabs[0].text)}</p></div></div>
  <div><h1>Hi! I’m <em>${esc(S.name)}</em></h1><p class="lede">${rich(S.about.lede)}</p><p class="copy">${rich(S.about.body)}</p>${S.resumeUrl ? `<a class="under" href="${esc(S.resumeUrl)}">View my resume ↗</a>` : ""}</div>
  </div></section>${connect()}${footer(false)}`;

const project = () => {
  const n = Math.max(0, projects.findIndex(p => p.slug === location.hash.slice(1))), p = projects[n], at = i => projects[(i + projects.length) % projects.length];
  document.title = `${p.title} | ${S.name}`;
  return `<section class="top haze"><div class="wrap"><a class="back" href="index.html#work">← All work</a><h1>${esc(p.title)}</h1>
  <div class="meta"><div><span>Project type</span>${esc(p.type)}</div><div><span>My role</span>${esc(p.role || "Add your role")}</div><div><span>Year</span>${esc(p.year || "Add the year")}</div></div>
  <p class="lede">${rich(p.summary || "Add one line on what this project is.")}</p><p class="copy">${rich(p.body || "Add a short paragraph: the problem, what you did, and how it turned out.")}</p>
  ${p.link ? `<a class="under" href="${esc(p.link)}">See it live →</a>` : ""}</div></section>
  <section class="dark"><div class="wrap shots">${cover(p)}${(p.images || []).map(s => `<img class="plain" src="${esc(s)}" alt="" loading="lazy">`).join("")}</div>
  <nav class="pager" aria-label="Projects"><div class="wrap"><a href="#${esc(at(n - 1).slug)}"><span>Previous project</span>← ${esc(at(n - 1).title)}</a><a class="next" href="#${esc(at(n + 1).slug)}"><span>Next project</span>${esc(at(n + 1).title)} →</a></div></nav></section>${footer(false)}`;
};

const nav = $(".nav"), main = $("#main");
nav.innerHTML = `<div class="wrap">${[["Home", "index.html", "home"], ["Work", page === "home" ? "#work" : "index.html#work", "project"], ["About", "about.html", "about"], ["Contact", page === "project" ? "index.html#contact" : "#contact", ""]]
  .map(([t, h, k]) => `<a href="${h}" ${k === page ? 'aria-current="page"' : ""}>${roll(t)}</a>`).join("")}</div>`;

/* nav turns light over dark sections */
const tone = () => {
  const s = [...main.querySelectorAll("section,footer")].find(e => { const r = e.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; });
  nav.classList.toggle("on-dark", !!s?.classList.contains("dark"));
  nav.classList.toggle("moved", scrollY > 30);
};
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
const draw = () => { main.innerHTML = { home, about, project }[page](); main.querySelectorAll(".reveal").forEach(e => seen.observe(e)); tone(); };

draw();
if (page !== "project" && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
addEventListener("scroll", tone, { passive: true });
if (page === "project") addEventListener("hashchange", () => { draw(); scrollTo({ top: 0, behavior: "instant" }); });

main.addEventListener("click", e => {
  if (e.target.closest("[data-top]")) { e.preventDefault(); scrollTo({ top: 0 }); }
  const t = e.target.closest("[role=tab]");
  if (t) pick(t);
});
const pick = t => {
  const all = [...main.querySelectorAll("[role=tab]")];
  all.forEach(b => { b.setAttribute("aria-selected", b === t); b.tabIndex = b === t ? 0 : -1; });
  $("#fact").textContent = S.about.tabs[all.indexOf(t)].text;
  $("#fact").setAttribute("aria-labelledby", t.id);
  $("#fact").classList.remove("swap"); void $("#fact").offsetWidth; $("#fact").classList.add("swap");
};
main.addEventListener("keydown", e => {
  if (!e.target.matches("[role=tab]") || !/^Arrow(Left|Right)$/.test(e.key)) return;
  const all = [...main.querySelectorAll("[role=tab]")], t = all[(all.indexOf(e.target) + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
  pick(t); t.focus();
});
}
