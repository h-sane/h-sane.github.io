/* ===== Rendering only — all content lives in content.js ===== */
const P = window.PORTFOLIO;
const LANG_COLORS = { Python:"#3572A5", TypeScript:"#3178c6", JavaScript:"#f1e05a", HTML:"#e34c26", CSS:"#563d7c", "C++":"#f34b7d", Kotlin:"#A97BFF" };
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const langDot = (l) => `<span class="gh-lang-dot" style="background:${LANG_COLORS[l]||"#8b949e"}"></span>${l}`;
const repoIcon = `<svg class="gh-pin-repoicon" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path></svg>`;
const starIcon = `<svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path></svg>`;

/* ---- Sidebar ---- */
(function sidebar(){
  const p = P.PROFILE;
  document.getElementById("hdrAvatar").src = p.avatar;
  const variants = p.resumeVariants.map(v => `<a href="${v.file}" target="_blank" rel="noopener">${v.label}</a>`).join("");
  document.getElementById("sidebar").append(el(`
    <div class="gh-sidebar-inner">
      <img class="gh-avatar" src="${p.avatar}" alt="${p.name}" />
      <div class="gh-status" title="Status">🟢 ${p.status}</div>
      <div class="gh-names">
        <h1 class="gh-fullname">${p.name}</h1>
        <span class="gh-login">${p.handle}</span>
      </div>
      <p class="gh-bio">${p.bio}</p>
      <a class="gh-btn gh-btn-block" href="${p.resume}" target="_blank" rel="noopener">Download résumé</a>
      <div class="gh-resume-variants"><span>Tailored:</span> ${variants}</div>
      <ul class="gh-follow"><li><strong>${p.followers}</strong> follower</li><li>·</li><li><strong>${p.following}</strong> following</li></ul>
      <ul class="gh-details">
        <li><span class="ic">🏢</span> ${p.company}</li>
        <li><span class="ic">📍</span> ${p.location}</li>
        <li><span class="ic">🎓</span> ${p.education}</li>
        <li><span class="ic">✉️</span> <a href="mailto:${p.email}">${p.email}</a></li>
        <li><span class="ic">📞</span> ${p.phone}</li>
        <li><span class="ic">🔗</span> <a href="${p.website}" target="_blank" rel="noopener">${p.website.replace(/^https?:\/\//,"")}</a></li>
        <li><span class="ic">💼</span> <a href="${p.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><span class="ic">🐙</span> <a href="${p.github}" target="_blank" rel="noopener">github.com/${p.handle}</a></li>
      </ul>
      <h2 class="gh-side-h">Achievements</h2>
      <div class="gh-badges">${p.achievements.map(a=>`<span class="gh-badge">${a.icon} ${a.label}</span>`).join("")}</div>
    </div>`));
})();

/* ---- Tabs ---- */
const TABS = [
  { id:"overview", icon:"📖", label:"Overview" },
  { id:"projects", icon:"📦", label:"Projects", count:P.REPOS.length },
  { id:"experience", icon:"💼", label:"Experience" },
  { id:"skills", icon:"🧰", label:"Skills" },
  { id:"blog", icon:"✍️", label:"Blog", count:P.POSTS.length },
  { id:"publications", icon:"📄", label:"Research" },
];
document.getElementById("tabs").append(...TABS.map(t => el(
  `<a class="gh-tab${t.id==="overview"?" active":""}" data-tab="${t.id}" href="#${t.id}"><span class="ti">${t.icon}</span> ${t.label}${t.count!=null?`<span class="gh-count">${t.count}</span>`:""}</a>`)));

/* ---- Stat tiles ---- */
document.getElementById("statTiles").append(...P.STATS.map(s => el(
  `<div class="gh-stat"><div class="gh-stat-val">${s.value}</div><div class="gh-stat-lbl">${s.label}</div></div>`)));

/* ---- Language bar ---- */
(function langBar(){
  const bar = P.LANGUAGES.map(l => `<span class="gh-lang-seg" style="width:${l.pct}%;background:${LANG_COLORS[l.name]||"#8b949e"}" title="${l.name} ${l.pct}%"></span>`).join("");
  const legend = P.LANGUAGES.map(l => `<span class="gh-lang-leg">${langDot(l.name)} <b>${l.pct}%</b></span>`).join("");
  document.getElementById("langCard").append(el(`<div><div class="gh-lang-bar">${bar}</div><div class="gh-lang-legend">${legend}</div></div>`));
})();

/* ---- Pinned ---- */
document.getElementById("pinnedGrid").append(...P.PINNED.map(r => el(`
  <div class="gh-pin">
    <div class="gh-pin-title">${repoIcon}<a href="${r.url}" target="_blank" rel="noopener">${r.name}</a><span class="gh-pin-vis">${r.vis}</span></div>
    <p class="gh-pin-desc">${r.desc}</p>
    <div class="gh-pin-meta"><span class="m">${langDot(r.lang)}</span>${r.home?`<span class="m">🔗 <a href="${r.home}" target="_blank" rel="noopener">Live demo</a></span>`:""}</div>
  </div>`)));

/* ---- Events ---- */
document.getElementById("eventGrid").append(...P.EVENTS.map(e => el(`
  <a class="gh-event" href="${e.url}" target="_blank" rel="noopener">
    <div class="gh-event-top"><span class="gh-event-role">${e.role}</span><span class="gh-event-date">${e.date}</span></div>
    <div class="gh-event-title">${e.title}</div>
    <p class="gh-event-desc">${e.desc}</p>
  </a>`)));

/* ---- Projects list (with search filter) ---- */
const repoList = document.getElementById("repoList");
const repoEmpty = document.getElementById("repoEmpty");
function renderRepos(q=""){
  q = q.trim().toLowerCase();
  const items = P.REPOS.filter(r => !q || (r.name+" "+r.desc+" "+r.topics.join(" ")+" "+r.lang).toLowerCase().includes(q));
  repoList.replaceChildren(...items.map(r => el(`
    <div class="gh-repo-item">
      <div class="gh-repo-info">
        <h3 class="gh-repo-name"><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a></h3>
        <p class="gh-repo-desc">${r.desc}</p>
        <div class="gh-topics">${r.topics.map(t=>`<span class="gh-topic">${t}</span>`).join("")}</div>
        <div class="gh-repo-meta">
          <span class="m">${langDot(r.lang)}</span>
          ${r.stars?`<span class="m">${starIcon}&nbsp;${r.stars}</span>`:""}
          <span>Updated ${r.updated}</span>
          ${r.home?`<a href="${r.home}" target="_blank" rel="noopener">🔗 Live demo</a>`:""}
        </div>
      </div>
    </div>`)));
  repoEmpty.hidden = items.length > 0;
}
renderRepos();

/* ---- Experience ---- */
document.getElementById("timeline").append(...P.EXPERIENCE.map(e => el(`
  <div class="gh-exp">
    <div class="gh-exp-head">
      <span class="gh-exp-role">${e.role} <span class="gh-exp-org">· ${e.org}</span></span>
      <span class="gh-exp-date">${e.date}</span>
    </div>
    <div class="gh-exp-loc">${e.loc}</div>
    <ul>${e.points.map(p=>`<li>${p}</li>`).join("")}</ul>
  </div>`)));

/* ---- Skills ---- */
document.getElementById("skillsWrap").append(...P.SKILLS.map(g => el(`
  <div class="gh-skill-group">
    <div class="gh-skill-label">${g.label}</div>
    <div class="gh-skill-tags">${g.items.map(i=>`<span class="gh-skill">${i}</span>`).join("")}</div>
  </div>`)));

/* ---- Education ---- */
document.getElementById("eduList").append(...P.EDU.map(e => el(`
  <div class="gh-repo-item">
    <div class="gh-repo-info">
      <h3 class="gh-repo-name" style="font-size:16px">${e.icon} ${e.name}</h3>
      <p class="gh-repo-desc" style="margin:0">${e.desc}</p>
    </div>
  </div>`)));

/* ---- Milestones ---- */
document.getElementById("activityFeed").append(...P.MILESTONES.map(a => el(`
  <div class="gh-feed-item">
    <div class="gh-feed-date">${a.date}</div>
    <div class="gh-feed-title">${a.title}</div>
    <div class="gh-feed-body">${a.body}</div>
  </div>`)));

/* ---- Blog ---- */
(function blog(){
  const list = document.getElementById("postList");
  if (!P.POSTS.length) { list.append(el(`<p class="gh-empty">No posts yet. Add one to the POSTS array in content.js.</p>`)); return; }
  list.append(...P.POSTS.map(post => el(`
    <a class="gh-post" href="${post.url}" target="_blank" rel="noopener">
      <div class="gh-post-head"><span class="gh-post-dot">✍️</span><span class="gh-post-title">${post.title}</span><span class="gh-post-date">${post.date}</span></div>
      <p class="gh-post-excerpt">${post.excerpt}</p>
      <div class="gh-topics">${post.tags.map(t=>`<span class="gh-topic">${t}</span>`).join("")}</div>
    </a>`)));
})();

/* ---- Contact ---- */
(function contact(){
  const p = P.PROFILE;
  document.getElementById("contactCard").append(el(`
    <div>
      <h2 class="gh-contact-h">Let's build something</h2>
      <p class="gh-contact-sub">Open to software / AI-ML roles and collaborations. The fastest way to reach me:</p>
      <div class="gh-contact-btns">
        <a class="gh-btn gh-btn-primary" href="mailto:${p.email}">✉️ Email me</a>
        <a class="gh-btn" href="${p.linkedin}" target="_blank" rel="noopener">💼 LinkedIn</a>
        <a class="gh-btn" href="${p.github}" target="_blank" rel="noopener">🐙 GitHub</a>
        <a class="gh-btn" href="${p.resume}" target="_blank" rel="noopener">📄 Résumé</a>
      </div>
    </div>`));
})();

/* ---- Publications ---- */
document.getElementById("pubList").append(el(`
  <div class="gh-pub-card">
    <span class="gh-pub-status">Under Review · March 2026</span>
    <h3 class="gh-pub-title">Automation Tree: A Persistent Hierarchical UI Execution Framework</h3>
    <div class="gh-pub-meta">Submitted to CIIR 2026 (International Conference on Computational Intelligence and Information Retrieval), Sister Nivedita University · proceedings in Springer LNNS (Scopus-indexed) · co-authored with G. Victo Sudha George and K. K. Rekha.</div>
    <p>Proposed a persistent hierarchical GUI representation enabling deterministic task execution via exposure-path traversal — eliminating the stateless re-discovery used by prior systems. Validated across 98 tasks on 6 Windows applications, achieving a 77.6% system-level success rate (100% within the Cache Planner and AX Executor domains).</p>
  </div>`));

/* ===== Contribution calendar ===== */
(function renderCalendar(){
  const data = window.CONTRIB;
  if (!data) return;
  const cal = document.getElementById("calendar");
  const counts = data.weeks.flatMap(w => w.contributionDays.map(d => d.contributionCount));
  const max = Math.max(1, ...counts);
  const level = (c) => c === 0 ? 0 : c >= max*0.6 ? 4 : c >= max*0.3 ? 3 : c >= max*0.12 ? 2 : 1;
  data.weeks.forEach(w => w.contributionDays.forEach(d => {
    cal.append(el(`<div class="gh-day" data-l="${level(d.contributionCount)}" title="${d.contributionCount} contribution${d.contributionCount===1?"":"s"} on ${d.date}"></div>`));
  }));
  document.getElementById("calHeading").textContent =
    `${data.totalContributions.toLocaleString()} contributions in the last year`;
})();

/* ===== Tabs + nav ===== */
const tabs = document.querySelectorAll(".gh-tab");
const panels = document.querySelectorAll(".gh-panel");
function showTab(name){
  if (![...tabs].some(t => t.dataset.tab === name)) return;
  tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === name));
  panels.forEach(p => p.classList.toggle("active", p.id === name));
}
document.getElementById("tabs").addEventListener("click", e => {
  const t = e.target.closest(".gh-tab"); if (!t) return;
  e.preventDefault(); showTab(t.dataset.tab); history.replaceState(null,"",`#${t.dataset.tab}`); window.scrollTo({top:0,behavior:"smooth"});
});
document.querySelectorAll(".gh-header-nav a").forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); showTab(a.dataset.nav); history.replaceState(null,"",`#${a.dataset.nav}`); window.scrollTo({top:0,behavior:"smooth"});
}));
if (location.hash) showTab(location.hash.slice(1));

/* ===== Search → filter projects ===== */
const search = document.getElementById("searchInput");
document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== search) { e.preventDefault(); search.focus(); }
});
search.addEventListener("input", () => { showTab("projects"); renderRepos(search.value); });

/* ===== Theme toggle ===== */
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});
