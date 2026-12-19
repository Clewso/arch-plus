// Import the projects data from the external JavaScript file
import { projects } from "./data/projects.js";

// Select the project gallery container
const projectGallery = document.querySelector("#project-gallery");
// Function to render project cards in the gallery
function renderProjects() {
  projectGallery.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");

    card.classList.add("project-card");
    card.dataset.category = project.category;

    card.innerHTML = `
      <button
        type="button"
        class="project-open"
        data-project-id="${project.id}"
      >
        <img
          src="${project.images[0]}"
          alt="${project.name}"
          loading="lazy"
        />

        <div class="project-overlay">
          <h3>${project.name}</h3>
        </div>
      </button>
    `;

    projectGallery.appendChild(card);
  });
}

renderProjects();

// Select filter buttons and project cards
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

// Function to filter projects based on the selected category
function filterProjects(category) {
  projectCards.forEach((card) => {
    const matches =
      category === "all" ||
      card.dataset.category === category;

    card.hidden = !matches;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterProjects(button.dataset.filter);
  });
});