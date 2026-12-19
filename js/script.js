/*
 * ARCH+ Design Studio
 * JavaScript for interactive features
Author: [Cleuso B. Gomes]
Class: [CSA 229]
Teacher: [Katherine Nolin, Ed.D., MCSE]
Date: [12/19/2026]
 */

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
  currentProject = project;
  currentImageIndex = 0;

  modalTitle.textContent = project.name;
  modalCategory.textContent = project.location;
  modalDescription.textContent = project.description;

  updateSlide();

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

// Contact Form Validation

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const serviceInput = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

// Function to validate the contact form
function showError(input, message) {
  const error = document.querySelector(`#${input.id}-error`);

  error.textContent = message;
  input.classList.add("invalid");
}

// Function to clear error messages
function clearError(input) {
  const error = document.querySelector(`#${input.id}-error`);

  error.textContent = "";
  input.classList.remove("invalid");
}

// Validate form inputs
function validateForm() {
  let isValid = true;

  // Clear previous errors
  clearError(nameInput);
  clearError(emailInput);
  clearError(serviceInput);
  clearError(messageInput);

  // Validate name
  if (nameInput.value.trim().length < 2) {
    showError(nameInput, "Enter a valid name.");
    isValid = false;
  }

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email address.");
    isValid = false;
  }

  // Validate service selection
  if (serviceInput.value === "") {
    showError(serviceInput, "Select a service.");
    isValid = false;
  }

  // Validate message
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "Enter at least 10 characters.");
    isValid = false;
  }

  return isValid;
}

// Handle form submission
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formStatus.textContent = "";

  if (validateForm()) {
    contactForm.reset();

    formStatus.textContent =
      "Thank you for your message! We'll get back to you soon.";
  }
});