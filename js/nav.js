/* nav.js: the header's "Questions" menu and the marker for the section being read.
   It does not depend on the data, so the header works while the page is still loading. */
(function () {
  "use strict";
  var menu = document.getElementById("nav-questions");
  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  // The menu closes after a choice, on Escape, and on a click anywhere else.
  if (menu) {
    menu.addEventListener("click", function (ev) { if (ev.target.closest("a")) menu.open = false; });
    document.addEventListener("click", function (ev) { if (menu.open && !menu.contains(ev.target)) menu.open = false; });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
  }

  // Mark the link of the section that is under the header (aria-current, styled in the stylesheet).
  var links = {};
  Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var ids = Object.keys(links), label = document.getElementById("nav-questions-text");
  function mark() {
    var line = 120, current = null;   // a section counts once its top has passed this far below the top of the window
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetParent !== null && el.getBoundingClientRect().top <= line) current = id;
    });
    ids.forEach(function (id) {
      if (id === current) links[id].setAttribute("aria-current", "true");
      else links[id].removeAttribute("aria-current");
    });
    if (menu) {
      var inQuestions = current !== null && /^q\d+$/.test(current);
      menu.classList.toggle("is-current", inQuestions);
      label.textContent = inQuestions ? "Questions: " + current.toUpperCase() : "Questions";
    }
  }
  var waiting = false;
  window.addEventListener("scroll", function () {
    if (waiting) return;
    waiting = true;
    window.requestAnimationFrame(function () { waiting = false; mark(); });
  }, { passive: true });
  window.addEventListener("resize", mark);
  mark();
})();
