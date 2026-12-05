/* theme.js: light and dark modes. Loaded in the <head> of both pages so the right
   colors are set before anything is drawn.
   Order of preference: a theme named in the page address (?theme=dark), then the choice
   remembered from the toggle, then the device's own setting. */
(function () {
  "use strict";
  var KEY = "theme";
  var ok = function (v) { return v === "dark" || v === "light" ? v : null; };
  function remembered() {
    try { return ok(window.localStorage.getItem(KEY)); } catch (e) { return null; }   // storage can be blocked
  }
  function fromAddress() {
    try { return ok(new URLSearchParams(window.location.search).get("theme")); } catch (e) { return null; }
  }
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var system = function () { return media && media.matches ? "dark" : "light"; };

  var chosen = fromAddress() || remembered();   // null means "follow the device"
  var listeners = [];
  function apply() { document.documentElement.setAttribute("data-theme", chosen || system()); }
  apply();

  // With no choice made, follow the device if its setting changes while the page is open.
  if (media && media.addEventListener) {
    media.addEventListener("change", function () {
      if (chosen) return;
      apply();
      listeners.forEach(function (fn) { fn(); });
    });
  }

  window.Theme = {
    current: function () { return document.documentElement.getAttribute("data-theme"); },
    chosen: function () { return chosen; },
    set: function (theme) {
      chosen = ok(theme);
      try {
        if (chosen) window.localStorage.setItem(KEY, chosen);
        else window.localStorage.removeItem(KEY);
      } catch (e) { /* the choice still applies to this page view */ }
      apply();
      listeners.forEach(function (fn) { fn(); });
    },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
