import { COPY, PROJECTS } from "./projects.js";

const state = { lang: "ar" };
const byId = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function card(project, index) {
  const copy = COPY[state.lang];
  const title = project.name[state.lang];
  return `
    <article class="card" id="${project.id}">
      <div class="shot">
        <img src="./${project.shot}" alt="${escapeHtml(title)}" width="900" height="1100" decoding="async">
        <span class="num">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="card-body">
        <div class="card-head">
          <h3>${escapeHtml(title)}</h3>
          <span class="kind">${escapeHtml(project.kind[state.lang])}</span>
        </div>
        <p class="what">${escapeHtml(project.body[state.lang])}</p>
        <div class="proof">
          <span class="proof-label">${escapeHtml(copy.proofTitle)}</span>
          <p>${escapeHtml(project.proof[state.lang])}</p>
        </div>
        <div class="stack">
          ${project.stack.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
        <div class="links">
          <a class="btn primary" href="${project.live}" target="_blank" rel="noopener">${escapeHtml(copy.live)} <span class="arrow">↗</span></a>
          <a class="btn ghost" href="${project.repo}" target="_blank" rel="noopener">${escapeHtml(copy.repo)}</a>
        </div>
      </div>
    </article>`;
}

function render() {
  const copy = COPY[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("en", state.lang === "en");

  byId("role").textContent = copy.role;
  byId("markText").textContent = state.lang === "ar" ? "حسن" : "Hassan";
  for (const link of document.querySelectorAll("[data-nav]")) {
    link.textContent = link.dataset.nav === "projects" ? copy.projectsTitle : copy.contactTitle;
  }
  byId("name").textContent = copy.name;
  byId("intro").textContent = copy.intro;
  byId("ctaProjects").textContent = copy.projectsTitle;
  byId("projectsTitle").textContent = copy.projectsTitle;
  byId("projectsNote").textContent = copy.projectsNote;
  byId("contactTitle").textContent = copy.contactTitle;
  byId("contactBody").textContent = copy.contactBody;
  byId("footerText").textContent = copy.footer;
  document.title = state.lang === "ar" ? "حسن الطحان · أدوات ويب بالعربي" : "Hassan El-Tahan · Web tools for Arabic speakers";
  byId("grid").innerHTML = PROJECTS.map((project, index) => card(project, index)).join("");
  for (const button of document.querySelectorAll(".lang-btn")) {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  }
}

function setLang(lang) {
  state.lang = lang === "en" ? "en" : "ar";
  try {
    localStorage.setItem("portfolio-lang", state.lang);
  } catch (error) {
    state.lang = state.lang;
  }
  render();
}

function boot() {
  let saved = "ar";
  try {
    saved = localStorage.getItem("portfolio-lang") || "ar";
  } catch (error) {
    saved = "ar";
  }
  state.lang = saved === "en" ? "en" : "ar";
  for (const button of document.querySelectorAll(".lang-btn")) {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  }
  render();
}

boot();
