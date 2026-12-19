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


