import { education, profile, projects, skills, technologies } from "../models/portfolio.js";
import { renderPortfolio } from "../views/portfolioView.js";

class PortfolioController {
  constructor(root, model) {
    this.root = root;
    this.model = model;
  }

  init() {
    this.root.innerHTML = renderPortfolio(this.model);
    this.root.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (button) this.filterProjects(button.dataset.filter);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    this.root.querySelectorAll(".section, .hero, .contact-section").forEach((section) => revealObserver.observe(section));
  }

  filterProjects(filter) {
    const cards = [...this.root.querySelectorAll(".project-card")];
    const visibleCount = cards.reduce((count, card) => {
      const visible = filter === "Tous" || card.dataset.category === filter;
      card.hidden = !visible;
      return count + Number(visible);
    }, 0);

    this.root.querySelectorAll("[data-filter]").forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    this.root.querySelector(".filter-status").textContent = `${visibleCount} projet${visibleCount > 1 ? "s" : ""}`;
  }
}

const app = document.querySelector("#portfolio-app");
if (app) new PortfolioController(app, { profile, skills, projects, education, technologies }).init();
