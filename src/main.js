import { categories, filterMotorcycles, motorcycles } from "./motorcycles.js";
import "./style.css";

const filtersElement = document.querySelector("#filters");
const gridElement = document.querySelector("#bike-grid");
const resultCount = document.querySelector("#result-count");
let activeCategory = "All bikes";

function bikeIllustration(bike) {
  return `<svg class="bike-illustration" viewBox="0 0 420 210" role="img" aria-label="Decorative illustration for the ${bike.name}">
    <ellipse cx="210" cy="178" rx="156" ry="10" fill="#171a18" opacity=".12" />
    <circle cx="116" cy="144" r="43" fill="#262a28"/><circle cx="116" cy="144" r="29" fill="#dad5cc"/><circle cx="116" cy="144" r="22" fill="#393d3a"/><circle cx="116" cy="144" r="4" fill="#c7c1b8"/>
    <circle cx="307" cy="144" r="43" fill="#262a28"/><circle cx="307" cy="144" r="29" fill="#dad5cc"/><circle cx="307" cy="144" r="22" fill="#393d3a"/><circle cx="307" cy="144" r="4" fill="#c7c1b8"/>
    <path d="M116 144l58-61 52 60H116l49-30 75 7 35-45 32 69" fill="none" stroke="#303532" stroke-width="8" stroke-linejoin="round"/>
    <path d="M167 111q9-37 49-44l36 14 32 31-62 14-55-15z" fill="var(--bike-paint)"/>
    <path d="M186 71q29-38 68-23l20 20-34 11-28-4-26 16z" fill="#292e2b"/>
    <path d="M269 89l26-13 25 12-11 17-39 4z" fill="#ede9e1"/>
    <path d="M170 111l-35 33m168-43l-5 43" stroke="#d4cfc6" stroke-width="7"/>
    <path d="M250 72l-9-17 15-2 25 13" fill="none" stroke="#292e2b" stroke-width="6" stroke-linecap="round"/>
    <path d="M199 121q13-18 29 0v20h-32z" fill="#4c524d"/>
  </svg>`;
}

function renderFilters() {
  filtersElement.innerHTML = categories
    .map(
      (category) => `
    <button class="filter-button${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}<span class="filter-arrow" aria-hidden="true">↗</span>
    </button>`,
    )
    .join("");
}

function renderBikes() {
  const visibleBikes = filterMotorcycles(motorcycles, activeCategory);
  resultCount.textContent = `${visibleBikes.length} ${visibleBikes.length === 1 ? "motorcycle" : "motorcycles"}${activeCategory === "All bikes" ? "" : ` · ${activeCategory}`}`;
  gridElement.innerHTML = visibleBikes.length
    ? visibleBikes
        .map(
          (bike) => `
    <article class="bike-card" style="--bike-paint: var(--${bike.color})">
      <div class="bike-card-art ${bike.color}">
        <span class="card-badge">${bike.badge}</span>
        <span class="card-number">${bike.number}</span>
        ${bikeIllustration(bike)}
        <span class="art-category">${bike.category.toUpperCase()}</span>
      </div>
      <div class="bike-card-info">
        <div><p class="bike-type">${bike.type} MOTORCYCLE</p><h3>${bike.name}</h3></div>
        <span class="card-link" aria-hidden="true">↗</span>
      </div>
      <p class="bike-tagline">${bike.tagline}</p>
      <p class="bike-description">${bike.description}</p>
    </article>`,
        )
        .join("")
    : '<p class="empty-state">No motorcycles in this category yet. Try another riding style.</p>';
}

filtersElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderBikes();
});

renderFilters();
renderBikes();
