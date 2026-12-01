/* =========================================================
   공통 헤더 / 푸터 — 메뉴를 바꾸려면 여기만 수정하면
   모든 페이지에 반영됩니다.
   ========================================================= */
const LAB = {
  short: "ICSL",
  name: "Intelligent Construction Safety Lab",
  univ: "Department of Safety Engineering, Incheon National University",
  deptUrl: "https://www.inu.ac.kr/safety/index.do",   // 안전공학과 홈페이지
  univUrl: "https://www.inu.ac.kr",
  footer: "© 2026 Tae-Keun Oh · Intelligent Construction Safety Lab, Incheon National University"
};

const MENU = [
  { label: "Home", href: "index.html" },
  { label: "Members", sub: [
      { label: "Advisor", href: "members.html#advisor" },
      { label: "Lab Members", href: "members.html#members" },
      { label: "Alumni", href: "members.html#alumni" } ] },
  { label: "Research", href: "research.html" },
  { label: "Publications", sub: [
      { label: "International", href: "publications.html#international" },
      { label: "Domestic (KCI)", href: "publications.html#domestic" },
      { label: "Books", href: "publications.html#books" } ] },
  { label: "Courses", href: "courses.html" },
  { label: "Admission", href: "admission.html" }
];

(function buildLayout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const isActive = (href) => href && href.split("#")[0] === page;

  const items = MENU.map((m) => {
    if (m.sub) {
      const active = m.sub.some((s) => isActive(s.href)) ? "active" : "";
      return `<li class="has-sub"><a href="${m.sub[0].href}" class="${active}">${m.label}</a>
        <ul class="sub">${m.sub.map((s) => `<li><a href="${s.href}">${s.label}</a></li>`).join("")}</ul></li>`;
    }
    return `<li><a href="${m.href}" class="${isActive(m.href) ? "active" : ""}">${m.label}</a></li>`;
  }).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <div class="brand-logo">${LAB.short}</div>
        <div class="brand-text"><strong>${LAB.name}</strong><span>${LAB.univ}</span></div>
      </a>
      <button class="menu-toggle" aria-label="Menu">☰</button>
      <nav class="nav"><ul>
        ${items}
        <li class="ext"><a href="${LAB.deptUrl}" target="_blank" rel="noopener">Dept ↗</a></li>
        <li class="ext"><a href="${LAB.univUrl}" target="_blank" rel="noopener">Univ ↗</a></li>
      </ul></nav>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="container">${LAB.footer}</div>`;
  document.body.append(footer);

  header.querySelector(".menu-toggle").addEventListener("click", () => {
    header.querySelector(".nav").classList.toggle("open");
  });
})();

/* ---------- 슬라이드쇼 ---------- */
document.querySelectorAll(".slider").forEach((slider) => {
  const track = slider.querySelector(".slides");
  const total = track.children.length;
  const counter = slider.querySelector(".counter");
  let i = 0, timer;
  const go = (n) => {
    i = (n + total) % total;
    track.style.transform = `translateX(-${i * 100}%)`;
    if (counter) counter.textContent = `${i + 1} / ${total}`;
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
  slider.querySelector(".prev").onclick = () => { go(i - 1); auto(); };
  slider.querySelector(".next").onclick = () => { go(i + 1); auto(); };
  go(0); auto();
});
