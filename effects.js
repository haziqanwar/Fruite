/* FRUITE jQuery effects. Loaded after jQuery and js/script.js.
   Effects: sliding FAQ answers, fading flavour cards, fading messages, back-to-top button. */
if (window.jQuery) {
  jQuery(function ($) {
    /* FAQ: slide answers open and closed */
    $(".acc-q").on("click", function () {
      const $answer = $(this).next(".acc-a");
      $(".acc-a").not($answer).slideUp(200);
      $answer.slideToggle(250);
    });
    /* Flavour cards fade in one after another */
    $(".card")
      .hide()
      .each(function (i) {
        $(this)
          .delay(i * 120)
          .fadeIn(400);
      });
    /* Pop-up messages fade in and out (replaces the plain toast in script.js) */
    window.toast = function (message) {
      const $t = $('<div class="toast" role="status"></div>')
        .text(message)
        .hide()
        .appendTo("body")
        .fadeIn(200);
      setTimeout(function () {
        $t.fadeOut(400, function () {
          $t.remove();
        });
      }, 2600);
    };
    /* Back-to-top button appears after scrolling */
    const $top = $('<button class="to-top" aria-label="Back to top">&uarr;</button>').appendTo("body");
    $(window).on("scroll", function () {
      $(this).scrollTop() > 300 ? $top.fadeIn(200) : $top.fadeOut(200);
    });
    $top.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 400);
    });
  });
}