"use strict";

// data.js의 skills와 projects를 사용합니다. HTML에서 data.js를 먼저 불러옵니다.

// 프로젝트 카드의 기존 SVG 개념 도형
const art = {
  data: '<rect x="5" y="22" width="40" height="55" rx="5"/><path d="M15 35h20M15 45h20M15 55h14M45 49h21m-6-5 6 5-6 5"/><rect x="70" y="32" width="35" height="35" rx="5"/><path d="M105 49h20m-6-5 6 5-6 5"/><rect x="130" y="32" width="25" height="35" rx="4"/><path d="M140 40v19m-5-5 5 5 5-5M82 43l-5 7 5 7m11-14 5 7-5 7"/>',
  dashboard:
    '<rect x="15" y="12" width="130" height="76" rx="7"/><path d="M15 28h130M42 28v60M23 38h11M23 47h11M23 56h11"/><rect x="50" y="36" width="41" height="18" rx="3"/><rect x="97" y="36" width="39" height="18" rx="3"/><path d="M50 80V61h86v19M62 77v-7m13 7V65m13 12v-4m13 4V63m13 14V68m13 9v-8"/>',
  pulse:
    '<rect x="40" y="5" width="80" height="90" rx="10"/><path d="M47 50h16l9-17 10 35 10-23 8 5h13M65 84h30M67 15h26"/>',
  scan: '<path d="M29 32V15h20m62 0h20v17m0 36v17h-20m-62 0H29V68"/><ellipse cx="80" cy="50" rx="30" ry="34"/><path d="M65 43h6m18 0h6m-15 4-3 12h6m-13 9q10 7 20 0M20 50h120"/>',
  drone:
    '<circle cx="30" cy="25" r="19"/><circle cx="130" cy="25" r="19"/><circle cx="30" cy="75" r="19"/><circle cx="130" cy="75" r="19"/><path d="M30 25l50 25 50-25M30 75l50-25 50 25"/><rect x="63" y="34" width="34" height="32" rx="7"/><circle cx="80" cy="50" r="7"/>',
  server:
    '<path d="M45 20h-9a14 14 0 1 0 0 28h14m60-28h14a14 14 0 1 1 0 28h-14M58 20a22 22 0 0 1 44 0"/><rect x="52" y="29" width="56" height="18" rx="4"/><rect x="52" y="50" width="56" height="18" rx="4"/><rect x="52" y="71" width="56" height="18" rx="4"/><path d="M60 38h3m-3 21h3m-3 21h3m10-42h25M73 59h25M73 80h25"/>',
};

// 공통 요소와 기술 태그 생성
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
function chips(items) {
  const c = el("div", "chips");
  items.forEach((x) => c.append(el("span", "", x)));
  return c;
}

// 기술 스택 카드 표시
const sg = document.querySelector("#skill-grid");
skills.forEach(([symbol, name, tags]) => {
  const card = el("article", "surface skill");
  const icon = el("div", "skill-icon", symbol);
  icon.setAttribute("aria-hidden", "true");
  card.append(icon, el("h3", "", name), chips(tags));
  sg.append(card);
});

// 프로젝트 상세 모달
const pg = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
let previousFocus;
function showProject(p) {
  previousFocus = document.activeElement;
  const body = document.querySelector("#dialog-content");
  body.replaceChildren();
  const title = el("h2", "dialog-title", p.title);
  title.id = "dialog-title";
  body.append(
    title,
    el("p", "dialog-sub", p.type + " · " + p.date),
    chips(p.tags),
  );
  [
    ["프로젝트 배경", p.background],
    ["담당 역할", p.role],
    ["결과 및 참고사항", p.result],
  ].forEach(([name, text]) => {
    const s = el("div", "dialog-section");
    s.append(el("h3", "", name), el("p", "", text));
    body.append(s);
  });
  if (p.link) {
    const links = el("div", "dialog-actions");
    const a = el("a", "btn primary", "GitHub 소스코드 ↗");
    a.href = p.link;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.append(a);
    body.append(links);
  }
  dialog.showModal();
}

// 프로젝트 카드 표시
projects.forEach((p, i) => {
  const card = el("article", "surface project");
  card.dataset.category = p.category;
  const top = el("div", "project-art");
  top.style.setProperty("--art-bg", p.color[0]);
  top.style.setProperty("--art-fg", p.color[1]);
  top.append(
    el(
      "span",
      "art-label",
      String(i + 1).padStart(2, "0") + " / " + p.type.toUpperCase(),
    ),
  );
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 160 100");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = art[p.key];
  top.append(svg);
  const body = el("div", "project-body");
  const meta = el("div", "project-meta");
  meta.append(el("span", "", p.type), el("span", "", p.date));
  const btn = el("button", "detail-button", "프로젝트 상세 보기");
  btn.type = "button";
  btn.setAttribute("aria-label", p.title + " 상세 보기");
  btn.append(el("span", "", "⊕"));
  btn.addEventListener("click", () => showProject(p));
  body.append(
    meta,
    el("h3", "", p.title),
    el("p", "", p.summary),
    chips(p.tags),
    btn,
  );
  card.append(top, body);
  pg.append(card);
});

// 모달 닫기와 키보드 초점 복귀
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("close", () => previousFocus?.focus());

// 프로젝트 분야 필터
const filters = [...document.querySelectorAll("[data-filter]")];
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let count = 0;
    [...pg.children].forEach((card) => {
      const ok =
        btn.dataset.filter === "all" ||
        card.dataset.category.split(" ").includes(btn.dataset.filter);
      card.hidden = !ok;
      if (ok) count++;
    });
    document.querySelector("#filter-status").textContent =
      count + "개의 프로젝트 표시";
  }),
);

// 모바일 메뉴
const nav = document.querySelector("#navigation"),
  toggle = document.querySelector(".menu-toggle");
const closeMenu = () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
};
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// 스크롤 위치에 따른 헤더와 메뉴 표시
const header = document.querySelector(".top");
function updateNav() {
  header.classList.toggle("solid", window.scrollY > 50);
  let current = "home";
  for (const id of [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "awards",
    "contact",
  ]) {
    if (document.getElementById(id).getBoundingClientRect().top < 150)
      current = id;
  }
  nav
    .querySelectorAll("a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.hash === "#" + (current === "awards" ? "experience" : current),
      ),
    );
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

// 메인 화면 직무 문구 교체
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const roles = [
    "Software Development",
    "IT Infrastructure",
    "Information Security",
  ];
  let roleIndex = 0;
  const role = document.querySelector("#role");
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    role.textContent = roles[roleIndex];
  }, 3000);
}
