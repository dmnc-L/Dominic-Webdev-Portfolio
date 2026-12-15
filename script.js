/* ==========================================================================
   script.js — Vanilla JavaScript for Carl Dominic Latina's Portfolio
   Loaded with `defer` in index.html so the DOM is ready when this runs.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initContactForm();
  updateFooterYear();
});

/**
 * 1. Dark / Light Theme Toggle
 * Toggles the `.dark-theme` class on <body> when the navbar button is clicked
 * and remembers the user's preference in localStorage.
 */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById("themeToggle");
  if (!themeToggleBtn) return;

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-theme", isDark);
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  };

  // Restore saved theme preference if available
  const savedTheme = localStorage.getItem("portfolioTheme");
  if (savedTheme === "dark") {
    applyTheme(true);
  }

  themeToggleBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-theme");
    const nextIsDark = !isCurrentlyDark;
    applyTheme(nextIsDark);
    localStorage.setItem("portfolioTheme", nextIsDark ? "dark" : "light");
  });
}

/**
 * 2. Contact Form Submit Handler (Required)
 * Prevents page reload, validates non-empty fields, shows the required alert,
 * and resets the form fields.
 */
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const messageInput = document.getElementById("contactMessage");

  contactForm.addEventListener("submit", (event) => {
    // Stop the browser from reloading the page
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    // Validate that all fields are filled in
    if (!nameValue || !emailValue || !messageValue) {
      alert("Please fill in your name, email address, and message before submitting.");
      return;
    }

    // Basic email format check
    if (!emailValue.includes("@") || !emailValue.includes(".")) {
      alert("Please enter a valid email address.");
      emailInput.focus();
      return;
    }

    // Required confirmation alert
    alert("Thank you for contacting me!");

    // Clear the form after successful submission
    contactForm.reset();
  });
}

/**
 * 3. Footer Year Helper
 * Keeps the copyright year current automatically.
 */
function updateFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
