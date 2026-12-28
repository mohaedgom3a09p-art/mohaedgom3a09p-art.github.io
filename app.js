import { CONTACT, COPY, PROJECTS } from "./projects.js";

const state = { lang: "ar", selected: 0 };
const byId = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pad(index) {
  return String(index + 1).padStart(2, "0");
}

function row(project, index) {
  const copy = COPY[state.lang];
  return `
    <article class="row" data-index="${index}" id="${project.id}">
      <button class="row-head" type="button" data-select="${index}" aria-expanded="false">
        <span class="row-num">${pad(index)}</span>
        <span class="row-name">${escapeHtml(project.name[state.lang])}</span>
        <span class="row-kind">${escapeHtml(project.kind[state.lang])}</span>
        <span class="row-arrow" aria-hidden="true">↗</span>
      </button>
      <div class="row-body">
        <div class="row-shot">
          <img src="./${project.shot}" alt="${escapeHtml(project.name[state.lang])}" width="900" height="1100" loading="lazy" decoding="async">
        </div>
        <div class="row-copy">
          <p class="row-what">${escapeHtml(project.body[state.lang])}</p>
          <div class="row-proof">
            <span class="tag">${escapeHtml(copy.proofTitle)}</span>
            <p>${escapeHtml(project.proof[state.lang])}</p>
          </div>
          <div class="row-stack">
            ${project.stack.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          </div>
          <div class="row-links">
            <a class="link-solid" href="${project.live}" target="_blank" rel="noopener">${escapeHtml(copy.live)} <span aria-hidden="true">↗</span></a>
            <a class="link-line" href="${project.repo}" target="_blank" rel="noopener">${escapeHtml(copy.repo)}</a>
          </div>
        </div>
      </div>
    </article>`;
}

function previewPanel(project) {
  const copy = COPY[state.lang];
  return `
    <div class="preview-inner">
      <div class="preview-shot">
        <img src="./${project.shot}" alt="${escapeHtml(project.name[state.lang])}" width="900" height="1100" decoding="async">
      </div>
      <div class="preview-copy">
        <div class="preview-top">
          <span class="preview-num">${pad(PROJECTS.indexOf(project))}</span>
          <h3>${escapeHtml(project.name[state.lang])}</h3>
        </div>
        <p class="preview-what">${escapeHtml(project.body[state.lang])}</p>
        <p class="preview-proof"><span class="tag">${escapeHtml(copy.proofTitle)}</span> ${escapeHtml(project.proof[state.lang])}</p>
        <div class="row-stack">${project.stack.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
        <div class="row-links">
          <a class="link-solid" href="${project.live}" target="_blank" rel="noopener">${escapeHtml(copy.live)} <span aria-hidden="true">↗</span></a>
          <a class="link-line" href="${project.repo}" target="_blank" rel="noopener">${escapeHtml(copy.repo)}</a>
        </div>
      </div>
    </div>`;
}

function renderContact() {
  const copy = COPY[state.lang];
  byId("contactList").innerHTML = CONTACT.map((entry) => {
    if (entry.href) {
      return `<li class="contact-item">
        <span class="contact-label">${escapeHtml(entry.label)}</span>
        <a class="contact-value" href="${entry.href}" target="_blank" rel="noopener">${escapeHtml(entry.value)} <span aria-hidden="true">↗</span></a>
      </li>`;
    }
    return `<li class="contact-item pending">
        <span class="contact-label">${escapeHtml(entry.label)}</span>
        <span class="contact-slot">${escapeHtml(copy.contactPending)} · ${escapeHtml(copy.contactPendingNote)}</span>
      </li>`;
  }).join("");
}

function render() {
  const copy = COPY[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("is-en", state.lang === "en");

  byId("markText").textContent = copy.name;
  byId("role").textContent = copy.role;
  byId("nameLine").textContent = copy.name;
  byId("intro").textContent = copy.intro;
  byId("facts").innerHTML = copy.facts
    .map(([value, label]) => `<div class="fact"><dt>${escapeHtml(value)}</dt><dd>${escapeHtml(label)}</dd></div>`)
    .join("");
  byId("projectsTitle").textContent = copy.projectsTitle;
  byId("projectsNote").textContent = copy.projectsNote;
  byId("contactTitle").textContent = copy.contactTitle;
  byId("contactNote").textContent = copy.contactNote;
  byId("footerText").textContent = copy.footer;
  byId("footerMeta").textContent = `${String(PROJECTS.length).padStart(2, "0")} · 2026`;
  document.title = state.lang === "ar" ? "حسن الطحان · أدوات ويب بالعربي" : "Hassan El-Tahan · Web tools for Arabic speakers";

  for (const link of document.querySelectorAll("[data-nav]")) {
    link.textContent = link.dataset.nav === "projects" ? copy.projectsTitle : copy.contactTitle;
  }

  byId("list").innerHTML = PROJECTS.map((project, index) => row(project, index)).join("");
  byId("preview").innerHTML = previewPanel(PROJECTS[state.selected]);
  renderContact();
  bindRows();

  for (const button of document.querySelectorAll(".lang-btn")) {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  }
}

function select(index) {
  state.selected = index;
  byId("preview").innerHTML = previewPanel(PROJECTS[index]);
  for (const element of document.querySelectorAll(".row")) {
    element.classList.toggle("active", Number(element.dataset.index) === index);
  }
}

function bindRows() {
  for (const button of document.querySelectorAll("[data-select]")) {
    const index = Number(button.dataset.select);
    button.addEventListener("click", () => {
      const article = button.closest(".row");
      const open = article.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
      select(index);
    });
    button.addEventListener("mouseenter", () => select(index));
    button.addEventListener("focus", () => select(index));
  }
  select(state.selected);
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
