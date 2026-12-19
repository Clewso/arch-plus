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

// Add click event listeners to filter buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterProjects(button.dataset.filter);
  });
});

// Project modal elements
const projectButtons = document.querySelectorAll(".project-open");
const projectModal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalCategory = document.querySelector("#modal-category");
const modalDescription = document.querySelector("#modal-description");
const modalImage = document.querySelector("#modal-image");
const modalClose = document.querySelector("#modal-close");

// Open and populate the project modal
function openProjectModal(project) {
  modalTitle.textContent = project.name;
  modalCategory.textContent = project.location;
  modalDescription.textContent = project.description;
  modalImage.src = project.images[0];
  modalImage.alt = project.name;

  projectModal.showModal();
}

// Project button event listeners
projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const projectId = Number(button.dataset.projectId);

    const selectedProject = projects.find((project) => {
      return project.id === projectId;
    });

    openProjectModal(selectedProject);
  });
});

// Close the project modal
modalClose.addEventListener("click", () => {
  projectModal.close();
});

// Image navigation elements
const prevImage = document.querySelector("#prev-image");
const nextImage = document.querySelector("#next-image");
const imageCounter = document.querySelector("#image-counter");

// Variables to keep track of the current project and image index
let currentProject = null;
let currentImageIndex = 0;

// Function to update the modal image and counter
function updateSlide() {
  modalImage.src = currentProject.images[currentImageIndex];
  modalImage.alt = currentProject.name;

  imageCounter.textContent =
    `${currentImageIndex + 1} / ${currentProject.images.length}`;
}

// Event listeners for image navigation buttons
function openProjectModal(project) {
  currentProject = project;
  currentImageIndex = 0;

  modalTitle.textContent = project.name;
  modalCategory.textContent = project.location;
  modalDescription.textContent = project.description;

  updateSlide();

  projectModal.showModal();
}

// Previous image button click event
nextImage.addEventListener("click", () => {
  currentImageIndex++;

  if (currentImageIndex >= currentProject.images.length) {
    currentImageIndex = 0;
  }

  updateSlide();
});

// Next image button click event
prevImage.addEventListener("click", () => {
  currentImageIndex--;

  if (currentImageIndex < 0) {
    currentImageIndex = currentProject.images.length - 1;
  }

  updateSlide();
});