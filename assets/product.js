// Product choice on Guide pages. The saved choice itself lives in window.FocalProduct
// (_layouts/default.html: localStorage, then a cookie, then memory). Without it (the
// Product choice setting off) this falls back to localStorage alone.
(function () {
  var KEY = "focal-product";
  var shared = window.FocalProduct;
  function ok(v) { return v === "home" || v === "restaurant"; }
  function get() {
    if (shared) return shared.get();
    try { var v = localStorage.getItem(KEY); return ok(v) ? v : null; } catch (e) { return null; }
  }
  function set(v) {
    if (shared) return shared.set(v);
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  // Guide pages: this script is the first child of the article, so it runs before the content paints.
  var doc = document.currentScript && document.currentScript.parentNode;
  if (!doc || !doc.classList.contains("doc") || doc.getAttribute("data-home") !== "on") return;
  doc.setAttribute("data-js", "");

  var own = doc.getAttribute("data-guide-product");        // restaurant, home or both
  var twin = doc.getAttribute("data-equivalent") || "";    // the other Product's Guide, if any
  var path = doc.getAttribute("data-url") || "";           // this Guide's path, without the site's base URL
  var base = doc.getAttribute("data-baseurl") || "";
  // Asking needs the landing page's chooser, so only when the Product choice setting is on.
  var choice = doc.getAttribute("data-choice") === "on";
  var twoVersions = choice && (own === "both" || !!twin);
  var hash = /^#[\w\-]*$/.test(window.location.hash) ? window.location.hash : "";

  function go(url) { doc.setAttribute("data-asking", ""); window.location.replace(url); }

  // A Guide with two versions needs to know the reader's Product. In order: ?product= in the
  // link (an explicit choice, so it is saved), then the saved choice, else ask on the landing
  // page and come back here.
  var q = new URLSearchParams(window.location.search).get("product");
  if (!choice) q = null; // with the Product choice setting off, ?product= is ignored
  var chosen = ok(q) ? q : get();
  if (twoVersions) {
    if (ok(q)) set(q);
    if (!chosen) { go(base + "/?return=" + encodeURIComponent(path) + (hash ? "&h=" + encodeURIComponent(hash) : "")); return; }
    // A link for one Product that landed on the other Product's single-Product Guide: go to its twin.
    if (own !== "both" && chosen !== own && ok(q) && twin) { go(twin + "?product=" + chosen + hash); return; }
  }

  // A Guide tagged both follows the choice, and shows it in the address bar so a copied link carries it.
  function show(v) {
    doc.setAttribute("data-product", v);
    if (choice && own === "both" && window.history && history.replaceState) {
      // Keep any other parameters and the #anchor; only ?product= changes.
      var params = new URLSearchParams(window.location.search);
      params.set("product", v);
      history.replaceState(null, "", window.location.pathname + "?" + params.toString() + window.location.hash);
    }
  }
  if (own === "both" && chosen) show(chosen);

  // Clicking "View for X instead" is a deliberate choice, so it saves.
  doc.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-switch]");
    if (!a) return;
    var v = a.getAttribute("data-switch");
    set(v);
    if (a.hasAttribute("data-flip")) { e.preventDefault(); show(v); }
  });
})();
