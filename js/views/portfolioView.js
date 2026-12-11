const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const localPath = (path) => `./${path.replace(/^\.?\//, "")}`;

const sectionHeading = (eyebrow, title, copy = "") => `
  <div class="section-heading">
    <div><p class="eyebrow">${escapeHTML(eyebrow)}</p><h2>${escapeHTML(title)}</h2></div>
    ${copy ? `<p class="section-copy">${escapeHTML(copy)}</p>` : ""}
  </div>`;

export function renderPortfolio({ profile, skills, projects, education, technologies }) {
  return `
    <section class="hero page-width" id="accueil">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> ${escapeHTML(profile.location)}</p>
        <h1>Concevoir.<br><span>Comprendre.</span><br>Faire avancer.</h1>
        <p class="hero-intro">${escapeHTML(profile.intro)}</p>
        <p class="hero-role">${escapeHTML(profile.role)}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#projets">Découvrir mes projets <span aria-hidden="true">↓</span></a>
          <a class="text-link" href="${escapeHTML(localPath(profile.cv))}" download="CV-Alix-Di-Rollo.pdf">Télécharger mon CV <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="portrait-frame"><img src="${escapeHTML(localPath("photo.jpg"))}" alt="Portrait d’Alix Di Rollo"></div>
        <div class="portrait-caption"><span class="caption-mark">✳</span><span>Curieux par nature,<br>collectif par conviction.</span></div>
        <span class="hero-index">PORTFOLIO / 2026</span>
      </div>
      <a class="scroll-cue" href="#profil"><span></span> Défiler pour explorer</a>
    </section>

    <section class="section page-width" id="profil">
      ${sectionHeading("01 — PROFIL", "Technique & vision d’ensemble", "Le numérique me passionne autant pour ce qu’on construit que pour la façon dont on le construit.")}
      <div class="profile-layout">
        <div class="profile-copy">${profile.about.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}</div>
        <aside class="profile-aside">
          <span class="aside-label">En quelques mots</span>
          <p>Développement<br>Gestion de projet<br>Systèmes d’information</p>
          <span class="aside-line"></span>
          <span class="aside-label">À côté du code</span>
          <p>Piano jazz · Escalade<br>Course à pied · Cyclisme</p>
        </aside>
      </div>
    </section>

    <section class="section section-tinted" id="competences">
      <div class="page-width">
        ${sectionHeading("02 — SAVOIR-FAIRE", "Des compétences qui se complètent", "Programmation, systèmes et gestion : un profil transversal, nourri par les projets.")}
        <div class="skills-grid">
          ${skills.map((skill, index) => `
            <a class="skill-card" href="${escapeHTML(localPath(skill.href))}">
              <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
              <span class="skill-category">${escapeHTML(skill.category)}</span>
              <h3>${escapeHTML(skill.title)}</h3>
              <p>${escapeHTML(skill.detail)}</p>
              <span class="card-arrow" aria-hidden="true">↗</span>
            </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="section page-width" id="projets">
      ${sectionHeading("03 — SÉLECTION", "Des idées mises en pratique", "Projets scolaires, créations personnelles et expériences collectives.")}
      <div class="project-toolbar" role="group" aria-label="Filtrer les projets">
        <button class="filter-button is-active" type="button" data-filter="Tous" aria-pressed="true">Tous <span>${projects.length}</span></button>
        ${["Scolaire", "Événement", "Personnel"].map((filter) => `<button class="filter-button" type="button" data-filter="${filter}" aria-pressed="false">${filter}</button>`).join("")}
        <p class="filter-status" aria-live="polite">${projects.length} projets</p>
      </div>
      <div class="projects-grid">
        ${projects.map((project, index) => `
          <article class="project-card" data-category="${escapeHTML(project.category)}">
            <a class="project-image${project.image ? "" : " project-image-placeholder"}" href="${escapeHTML(localPath(project.href))}" aria-label="Découvrir ${escapeHTML(project.title)}">
              ${project.image ? `<img src="${escapeHTML(localPath(project.image))}" alt="${escapeHTML(project.alt)}" loading="lazy">` : `<span>${String(index + 1).padStart(2, "0")}</span>`}
              <span class="project-image-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="project-meta"><span>${escapeHTML(project.category)}</span><span>${escapeHTML(project.year)}</span></div>
            <h3><a href="${escapeHTML(localPath(project.href))}">${escapeHTML(project.title)}</a></h3>
            <p class="project-subtitle">${escapeHTML(project.subtitle)}</p>
            <p class="project-description">${escapeHTML(project.description)}</p>
            <div class="tag-list">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
          </article>`).join("")}
      </div>
    </section>

    <section class="section section-tinted">
      <div class="page-width">
        ${sectionHeading("04 — PARCOURS", "Apprendre, construire, progresser")}
        <div class="journey-layout">
          <div class="education-list">${education.map((item) => `
            <article class="education-item">
              <span class="education-dates">${escapeHTML(item.dates)}</span>
              <div><h3>${escapeHTML(item.title)}</h3><p class="education-place">${escapeHTML(item.place)}</p><p>${escapeHTML(item.note)}</p></div>
            </article>`).join("")}</div>
          <div class="technology-panel">
            <p class="eyebrow">OUTILS & TECHNOLOGIES</p>
            ${technologies.map((technology) => `
              <div class="technology-item">
                <div class="technology-label"><span>${escapeHTML(technology.name)}</span><span>${escapeHTML(technology.level)}</span></div>
                <div class="technology-track"><span style="--skill-width:${technology.width}%"></span></div>
              </div>`).join("")}
          </div>
        </div>
        <a class="learning-link" href="./pfapprentissage.html"><span>Portfolio d’apprentissage</span><span>Mon dossier de compétences détaillé · BUT Informatique niveau 2</span><span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <footer class="contact-section page-width" id="contact">
      <p class="eyebrow">05 — ET MAINTENANT ?</p>
      <h2>Une idée en tête ?<br><span>Parlons-en.</span></h2>
      <a class="button button-primary" href="mailto:${escapeHTML(profile.email)}">Écrire un message <span aria-hidden="true">↗</span></a>
      <div class="contact-bottom">
        <a class="brand" href="#accueil">ADR<span>.</span></a>
        <div class="social-links">
          <a href="${escapeHTML(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="${escapeHTML(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a>
        </div>
        <span>© ${new Date().getFullYear()} Alix Di Rollo</span>
      </div>
    </footer>`;
}
