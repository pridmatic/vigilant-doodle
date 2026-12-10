// Shared navigation, theme, mobile menu, modal, slideshow, search, and FAQ behavior.
$(function () {
  const savedTheme = localStorage.getItem("chessTheme");
  if (savedTheme === "dark") {
    $("body").addClass("dark");
  }
  updateThemeButton();

  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("chessTheme", $("body").hasClass("dark") ? "dark" : "light");
    updateThemeButton();
  });

  function updateThemeButton() {
    const isDark = $("body").hasClass("dark");
    $(".theme-toggle")
      .attr("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode")
      .text(isDark ? "☀" : "☾");
  }

  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });

  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
  });

  // Smooth scrolling for internal links.
  $('a[href^="#"]').on("click", function (event) {
    const target = $($(this).attr("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 90 }, 500);
    }
  });

  // Welcome popup appears once per browser session on the home page.
  if ($("body").data("page") === "home" && !sessionStorage.getItem("chessWelcomeSeen")) {
    $("#welcomeModal").addClass("show");
  }

  $(".welcome-close, #welcomeContinue").on("click", function () {
    $("#welcomeModal").removeClass("show");
    sessionStorage.setItem("chessWelcomeSeen", "true");
  });

  // Image slideshow with previous, next, and automatic playback.
  let slideIndex = 0;
  const slides = $(".slide");

  function showSlide(index) {
    if (!slides.length) return;
    slideIndex = (index + slides.length) % slides.length;
    slides.removeClass("active").eq(slideIndex).addClass("active");
  }

  if (slides.length) {
    showSlide(0);
    $(".slide-next").on("click", () => showSlide(slideIndex + 1));
    $(".slide-prev").on("click", () => showSlide(slideIndex - 1));
    setInterval(() => showSlide(slideIndex + 1), 5000);
  }

  // FAQ accordion using jQuery.
  $(".faq-question").on("click", function () {
    const item = $(this).closest(".faq-item");
    const answer = item.find(".faq-answer");

    if (item.hasClass("open")) {
      answer.slideUp(300);
      item.removeClass("open");
    } else {
      $(".faq-item.open .faq-answer").slideUp(300);
      $(".faq-item").removeClass("open");
      answer.slideDown(300);
      item.addClass("open");
    }
  });

  // Dynamic opening search.
  $("#openingSearch").on("keyup", function () {
    const query = $(this).val().toLowerCase().trim();
    $("#openingTable tbody tr").each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(query));
    });
    $(".opening-card").each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(query));
    });
  });
});
