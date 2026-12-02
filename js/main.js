/* =========================================================
   공통 헤더 / 푸터 — 메뉴를 바꾸려면 여기만 수정하면
   모든 페이지에 반영됩니다.
   ========================================================= */
const LAB = {
  short: "ICSL",
  name: "지능형건설안전연구실",
  univ: "Intelligent Construction Safety Lab · 인천대학교 안전공학과",
  deptUrl: "https://www.inu.ac.kr/safety/index.do",   // 안전공학과 홈페이지
  univUrl: "https://www.inu.ac.kr",
  footer: "© 2026 오태근 · 인천대학교 안전공학과 지능형건설안전연구실 (Intelligent Construction Safety Lab)"
};

const MENU = [
  { label: "홈", href: "index.html" },
  { label: "구성원", sub: [
      { label: "지도교수", href: "members.html#advisor" },
      { label: "연구실 구성원", href: "members.html#members" },
      { label: "졸업생", href: "members.html#alumni" } ] },
  { label: "연구과제", href: "research.html" },
  { label: "논문", sub: [
      { label: "국제 학술지", href: "publications.html#international" },
      { label: "국내 학술지", href: "publications.html#domestic" },
      { label: "심사 중인 논문", href: "publications.html#under-review" },
      { label: "저서", href: "publications.html#books" } ] },
  { label: "강의", sub: [
      { label: "학부", href: "courses.html#undergrad" },
      { label: "일반대학원", href: "courses.html#grad" },
      { label: "공학대학원", href: "courses.html#eng-grad" } ] },
  { label: "공지사항", href: "notice.html" },
  { label: "입학안내", href: "admission.html" }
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
      <button class="menu-toggle" aria-label="메뉴">☰</button>
      <nav class="nav"><ul>
        ${items}
        <li class="ext"><a href="${LAB.deptUrl}" target="_blank" rel="noopener">학과 ↗</a></li>
        <li class="ext"><a href="${LAB.univUrl}" target="_blank" rel="noopener">대학 ↗</a></li>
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

/* ---------- 홈 화면 Latest News: notice.html 맨 위 3개를 자동으로 가져옴 ---------- */
(function latestNews() {
  const box = document.getElementById("latest-news");
  if (!box) return;
  fetch("notice.html").then((r) => r.text()).then((html) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const items = [...doc.querySelectorAll("details.notice")].slice(0, 3);
    if (!items.length) { box.innerHTML = "<li>등록된 공지가 없습니다.</li>"; return; }
    box.innerHTML = items.map((d) => {
      const q = (s) => (d.querySelector(s) ? d.querySelector(s).outerHTML : "");
      return `<li><a href="notice.html#${d.id}">${q(".n-date")}${q(".n-tag")}${q(".n-title")}${q(".status")}</a></li>`;
    }).join("");
  }).catch(() => { box.innerHTML = '<li><a href="notice.html">공지사항 전체 보기 →</a></li>'; });
})();
