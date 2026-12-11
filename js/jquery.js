// jQuery enhancements: FAQ accordion, explanations, filtering, and animations.
$(function () {
  $(document).ready(function () {
    $(".faq-question").attr("aria-expanded", "false");
    $(".faq-answer").hide();

    $(document).on("click", ".faq-question", function () {
      const $item = $(this).closest(".faq-item");
      const willOpen = !$item.hasClass("open");

      $(".faq-item.open").removeClass("open").find(".faq-question").attr("aria-expanded", "false");
      $(".faq-answer").slideUp(180);

      if (willOpen) {
        $item.addClass("open").find(".faq-question").attr("aria-expanded", "true");
        $item.find(".faq-answer").stop(true).slideDown(240);
      }
    });

    $(document).on("click", ".explanation-toggle", function () {
      const target = $(this).data("target");
      $(target).stop(true).slideToggle(220);
      $(this).text($(target).is(":visible") ? "Hide explanation" : "Show explanation");
    });

    $(document).on("input", "#explorerSearch", function () {
      filterExplorerCards();
    });

    $(document).on("change", "#explorerStyle", function () {
      filterExplorerCards();
    });

    $(".card, .opening-card").hide().each(function (index) {
      $(this).delay(index * 45).fadeIn(260);
    });

    $(document).on("click", 'a[href^="#"]', function (event) {
      const target = $($(this).attr("href"));
      if (target.length) {
        event.preventDefault();
        $("html, body").stop().animate({ scrollTop: target.offset().top - 80 }, 480);
      }
    });
  });

  function filterExplorerCards() {
    const query = ($("#explorerSearch").val() || "").toLowerCase().trim();
    const style = $("#explorerStyle").val() || "all";
    let visibleCount = 0;

    $(".explorer-card").each(function () {
      const matchesSearch = $(this).text().toLowerCase().includes(query);
      const matchesStyle = style === "all" || $(this).hasClass("style-" + style);
      const matches = matchesSearch && matchesStyle;

      $(this).stop(true).toggle(matches);
      if (matches) visibleCount++;
    });

    $("#explorerCount").text(visibleCount + " opening" + (visibleCount === 1 ? "" : "s") + " found");
  }

  window.filterExplorerCards = filterExplorerCards;
});
