// Shared navigation, theme, modal, slideshow, search, and FAQ behavior.
const savedTheme = localStorage.getItem("chessTheme");
if (savedTheme === "dark") document.body.classList.add("dark");
if (savedTheme === "light") document.body.classList.remove("dark");
updateThemeButton();

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("chessTheme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  });
});

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    button.textContent = isDark ? "☀" : "☾";
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const welcomeModal = document.getElementById("welcomeModal");
if (document.body.dataset.page === "home" && welcomeModal && !sessionStorage.getItem("chessWelcomeSeen")) {
  welcomeModal.classList.add("show");
}
document.querySelectorAll(".welcome-close, #welcomeContinue").forEach((button) => {
  button.addEventListener("click", () => {
    welcomeModal?.classList.remove("show");
    sessionStorage.setItem("chessWelcomeSeen", "true");
  });
});

const slides = [...document.querySelectorAll(".slide")];
let slideIndex = 0;
function showSlide(index) {
  if (!slides.length) return;
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => slide.classList.toggle("active", position === slideIndex));
}
if (slides.length) {
  showSlide(0);
  document.querySelector(".slide-next")?.addEventListener("click", () => showSlide(slideIndex + 1));
  document.querySelector(".slide-prev")?.addEventListener("click", () => showSlide(slideIndex - 1));
  window.setInterval(() => showSlide(slideIndex + 1), 5000);
}

document.querySelectorAll(".faq-question").forEach((button) => {
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const shouldOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      openItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    });
    if (shouldOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

const legacyOpeningSearch = document.getElementById("openingSearch");
if (legacyOpeningSearch && document.getElementById("openingTable")) {
  legacyOpeningSearch.addEventListener("input", () => {
    const query = legacyOpeningSearch.value.toLowerCase().trim();
    document.querySelectorAll("#openingTable tbody tr, .opening-card").forEach((item) => {
      item.hidden = !item.textContent.toLowerCase().includes(query);
    });
  });
}
