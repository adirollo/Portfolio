import { details } from "../models/details.js";
import { renderDetail } from "../views/detailView.js";

const root = document.querySelector("#detail-main");
const page = root?.dataset.page?.toLocaleLowerCase("fr");
const detail = page ? details[page] : undefined;

if (root && detail) {
  document.title = `${detail.title} | Alix Di Rollo`;
  root.innerHTML = renderDetail(detail);
} else if (root) {
  root.innerHTML = `
    <section class="hero">
      <h1 class="title-main">Page introuvable</h1>
      <p>Le contenu demandé n’est pas disponible.</p>
      <a class="email-btn" href="./index.html#projets">← Retour au portfolio</a>
    </section>`;
}
