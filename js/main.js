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
  footer: "© 2026 인천대학교 안전공학과 지능형건설안전연구실"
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
      <a class="brand" href="index.html" aria-label="인천대학교 안전공학과 지능형건설안전연구실 홈">
        <img class="inu-logo" src="images/inu-safety-logo.png" alt="인천대학교 안전공학과">
        <span class="brand-divider"></span>
        <div class="brand-text"><strong>${LAB.name}</strong><span>Intelligent Construction Safety Lab</span></div>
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
  footer.innerHTML = `
    <div class="footer-band"></div>
    <div class="container footer-grid">
      <div class="f-col">
        <h4>인천대학교 지능형건설안전연구실</h4>
        <p>(22012) 인천광역시 연수구 아카데미로 119<br>인천대학교 공과대학 C동 350호</p>
        <p class="f-icon">☎ <a href="tel:032-835-8294">032-835-8294</a></p>
        <p class="f-icon">✉ <a href="mailto:tkoh@inu.ac.kr">tkoh@inu.ac.kr</a></p>
        <p class="f-icon">📍 <a href="index.html#contact">오시는 길</a></p>
      </div>
      <div class="f-col">
        <h4>바로가기</h4>
        <a href="members.html">구성원</a>
        <a href="research.html">연구과제</a>
        <a href="publications.html">논문</a>
        <a href="courses.html">강의</a>
        <a href="notice.html">공지사항</a>
        <a href="admission.html">입학안내</a>
      </div>
      <div class="f-col">
        <h4>관련 사이트</h4>
        <a href="${LAB.univUrl}" target="_blank" rel="noopener">인천대학교</a>
        <a href="${LAB.deptUrl}" target="_blank" rel="noopener">인천대학교 안전공학과</a>
        <a href="https://www.inu.ac.kr/graduate/index.do" target="_blank" rel="noopener">인천대학교 일반대학원</a>
        <a href="https://industry.inu.ac.kr/industry/index.do" target="_blank" rel="noopener">인천대학교 공학대학원</a>
      </div>
      <div class="f-col f-brand">
        <div class="f-logo"><span class="brand-logo">${LAB.short}</span><span><strong>지능형건설안전연구실</strong><br><small>Intelligent Construction Safety Lab</small></span></div>
        <p>${LAB.footer}</p>
      </div>
    </div>`;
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

/* KCI 논문 링크: 제목을 복사하고 KCI 논문 검색 화면을 엽니다.
   검색 결과 주소 형식이 확인되면 KCI_URL에 {q} 자리를 넣으면 바로 결과로 이동합니다. */
(function () {
  const KCI_URL = "https://www.kci.go.kr/kciportal/po/search/poArtiSear.kci";
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "kci-toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 3500);
  }
  document.addEventListener("click", function (e) {
    const a = e.target.closest("a.kci[data-kci]");
    if (!a) return;
    const title = a.getAttribute("data-kci");
    if (KCI_URL.includes("{q}")) { a.href = KCI_URL.replace("{q}", encodeURIComponent(title)); return; }
    try { navigator.clipboard && navigator.clipboard.writeText(title); } catch (err) {}
    toast("논문 제목이 복사되었습니다. KCI 검색창에 붙여넣기(Ctrl+V) 하세요.");
  });
})();
