const header = document.querySelector("[data-header]");
const planCard = document.querySelector("[data-plan-card]");
const planButtons = document.querySelectorAll("[data-plan]");
const orgCard = document.querySelector("[data-org-card]");
const orgButtons = document.querySelectorAll("[data-org]");

const plans = {
  current: {
    label: "2025년 12월 기준",
    value: "47명 · 매출 82억",
    description: "SMB 중심의 노을AI 운영 기반 확보",
  },
  target: {
    label: "2026년 목표",
    value: "70명 · 매출 150억",
    description: "엔터프라이즈 라인 출시와 해외 PoC 준비",
  },
};

const orgs = {
  product: {
    label: "프로덕트본부 · 본부장 정재훈",
    size: "22명",
    teams: ["개발팀 12명 · 팀장 윤성호", "디자인팀 4명 · 팀장 한지원", "프로덕트매니저팀 6명 · 팀장 조윤서"],
  },
  business: {
    label: "사업본부 · 본부장 강수민",
    size: "12명",
    teams: ["영업팀 6명 · 팀장 임진우", "마케팅팀 4명 · 팀장 신유라", "CS팀 2명 · 팀장 오민철"],
  },
  management: {
    label: "경영지원본부 · 본부장 최영민",
    size: "8명",
    teams: ["인사팀 3명 · 팀장 이수진", "재무팀 3명 · 팀장 박정현", "총무팀 2명 · 팀장 김다영"],
  },
  ai: {
    label: "AI연구소 · 소장 황도현",
    size: "5명",
    teams: ["AI연구개발팀 5명 · 팀장 서지안"],
  },
};

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function setPlan(key) {
  const plan = plans[key];
  planCard.innerHTML = `
    <p class="plan-label">${plan.label}</p>
    <strong>${plan.value}</strong>
    <span>${plan.description}</span>
  `;

  planButtons.forEach((button) => {
    const isActive = button.dataset.plan === key;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function setOrg(key) {
  const org = orgs[key];
  const teams = org.teams.map((team) => `<li>${team}</li>`).join("");
  orgCard.innerHTML = `
    <p>${org.label}</p>
    <h3>${org.size}</h3>
    <ul>${teams}</ul>
  `;

  orgButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.org === key);
  });
}

window.addEventListener("scroll", updateHeader, { passive: true });
planButtons.forEach((button) => button.addEventListener("click", () => setPlan(button.dataset.plan)));
orgButtons.forEach((button) => button.addEventListener("click", () => setOrg(button.dataset.org)));
updateHeader();
