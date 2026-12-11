/* RODEO documentation client: theme, lightbox, search, copy buttons. */
(function () {
  "use strict";

  // Theme ------------------------------------------------------------------
  var root = document.documentElement;
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("rodeo-docs-theme", theme); } catch (e) {}
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
      var icon = btn.querySelector(".bi");
      if (icon) icon.className = "bi " + (theme === "light" ? "bi-moon-stars" : "bi-sun");
    });
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
  });

  // Mobile sidebar ---------------------------------------------------------
  var side = document.getElementById("docsNav");
  var menuBtn = document.querySelector("[data-menu-toggle]");
  if (menuBtn && side) {
    menuBtn.addEventListener("click", function () {
      var open = side.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (event) {
      if (window.innerWidth > 1000) return;
      if (side.contains(event.target) || menuBtn.contains(event.target)) return;
      side.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  }

  // Copy buttons -----------------------------------------------------------
  document.querySelectorAll("pre").forEach(function (pre) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "Copy";
    button.addEventListener("click", function () {
      var code = pre.querySelector("code") || pre;
      var text = code.innerText;
      function done() { button.textContent = "Copied"; setTimeout(function () { button.textContent = "Copy"; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var area = document.createElement("textarea");
        area.value = text; document.body.appendChild(area); area.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(area);
      }
    });
    pre.appendChild(button);
  });

  // Lightbox ---------------------------------------------------------------
  var shots = Array.prototype.slice.call(document.querySelectorAll("[data-shot]"));
  var box = document.getElementById("shotLightbox");
  if (box && shots.length) {
    var image = box.querySelector("[data-lightbox-image]");
    var caption = box.querySelector("[data-lightbox-caption]");
    var counter = box.querySelector("[data-lightbox-count]");
    var current = 0;
    var lastFocus = null;
    function show(index) {
      current = (index + shots.length) % shots.length;
      var shot = shots[current];
      image.src = shot.getAttribute("data-shot");
      image.alt = shot.getAttribute("data-caption") || "";
      caption.textContent = shot.getAttribute("data-caption") || "";
      counter.textContent = String(current + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0");
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      box.querySelector("[data-lightbox-close]").focus();
    }
    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    shots.forEach(function (shot, index) {
      shot.addEventListener("click", function () { lastFocus = shot; show(index); });
    });
    box.querySelector("[data-lightbox-close]").addEventListener("click", close);
    box.querySelector("[data-lightbox-prev]").addEventListener("click", function () { show(current - 1); });
    box.querySelector("[data-lightbox-next]").addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (event) { if (event.target === box) close(); });
    document.addEventListener("keydown", function (event) {
      if (!box.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  // Search -----------------------------------------------------------------
  var modal = document.getElementById("docsSearch");
  var input = modal ? modal.querySelector("[data-search-input]") : null;
  var results = modal ? modal.querySelector("[data-search-results]") : null;
  var index = null;
  var lastActive = null;
  function loadIndex() {
    if (index) return Promise.resolve(index);
    return fetch("search-index.json").then(function (response) { return response.json(); }).then(function (data) { index = data; return data; });
  }
  function openSearch() {
    if (!modal) return;
    lastActive = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    loadIndex();
    input.value = "";
    results.innerHTML = '<div class="search-empty">Type to search the manual.</div>';
    setTimeout(function () { input.focus(); }, 30);
  }
  function closeSearch() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastActive) lastActive.focus();
  }
  document.querySelectorAll("[data-search-open]").forEach(function (btn) { btn.addEventListener("click", openSearch); });
  if (modal) {
    modal.addEventListener("click", function (event) { if (event.target === modal) closeSearch(); });
    document.addEventListener("keydown", function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
      if (event.key === "Escape" && modal.classList.contains("is-open")) closeSearch();
    });
    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      if (!query) { results.innerHTML = '<div class="search-empty">Type to search the manual.</div>'; return; }
      loadIndex().then(function (entries) {
        var hits = entries.filter(function (entry) {
          return (entry.title + " " + entry.text + " " + (entry.headings || []).join(" ")).toLowerCase().indexOf(query) !== -1;
        }).slice(0, 14);
        if (!hits.length) { results.innerHTML = '<div class="search-empty">No matches. Try a broader term.</div>'; return; }
        results.innerHTML = hits.map(function (hit) {
          return '<a class="search-hit" href="' + hit.url + '"><strong>' + hit.title + '</strong><span>' + (hit.group || "") + '</span></a>';
        }).join("");
      });
    });
  }
})();
