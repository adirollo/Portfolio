const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

export function renderDetail(detail) {
  return `
    <header class="hero reveal">
      <p class="eyebrow">${escapeHTML(detail.category)}${detail.year ? ` · ${escapeHTML(detail.year)}` : ""}</p>
      <h1 class="title-main">${escapeHTML(detail.title)}</h1>
      ${detail.context ? `<div class="description glass-panel"><div class="glass-content"><p>${escapeHTML(detail.context)}</p></div></div>` : ""}
    </header>
    ${detail.outcomes?.length ? `
      <section class="section reveal">
        <h2>À propos</h2>
        <div class="content-block glass-panel"><div class="glass-content">
          <p>J'ai pu, à travers ce projet, me familiariser avec les compétences suivantes :</p>
          <ul>${detail.outcomes.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div></div>
      </section>` : ""}
    ${detail.sections?.length ? `
      <section class="section reveal learning-detail">
        ${detail.sections.map((section) => `
          <article class="learning-detail-item">
            <h2>${escapeHTML(section.title)}</h2>
            <div class="content-block glass-panel"><div class="glass-content">
              ${section.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}
            </div></div>
          </article>`).join("")}
      </section>` : ""}
    ${detail.externalLink || detail.images?.length ? `
      <section class="section reveal">
        <h2>${detail.externalLink ? "Découvrir le projet" : "Galerie & Rendu"}</h2>
        ${detail.externalLink ? `<p><a class="detail-external-link" href="${escapeHTML(detail.externalLink.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(detail.externalLink.label)} ↗</a></p>` : ""}
        ${detail.images?.length ? `<div class="media-grid">${detail.images.map((image) => `
          <figure class="media-item glass-panel"><div class="glass-content"><img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}"></div></figure>`).join("")}</div>` : ""}
      </section>` : ""}
    <footer class="reveal detail-footer">
      <a href="./index.html#projets" class="email-btn">← Revenir aux projets</a>
      <a href="./index.html#contact" class="detail-contact-link">Contact</a>
      <p class="copyright">© ${new Date().getFullYear()} — Alix Di Rollo</p>
    </footer>`;
}
