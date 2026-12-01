// WCAG 2.1.1 (Keyboard): the theme makes highlighted code blocks keyboard-scrollable.
// Do the same for wide tables and for <pre> blocks outside a Rouge wrapper.
document.addEventListener("DOMContentLoaded", function () {
  document
    .querySelectorAll(".main-content .table-wrapper, .main-content pre:not(.highlight)")
    .forEach(function (el) {
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    });
});

// WCAG 4.1.3 (Status Messages): stopgap until the theme's search widget exposes its
// results to screen readers. Announce the result count in a polite live region.
document.addEventListener("DOMContentLoaded", function () {
  var results = document.getElementById("search-results");
  if (!results) return;

  var status = document.createElement("div");
  status.className = "a11y-visually-hidden";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  document.body.appendChild(status);

  var timer = null;
  function announce() {
    var count = results.querySelectorAll(".search-results-list-item").length;
    var noResults = results.querySelector(".search-no-result");
    if (count > 0) {
      status.textContent = count + (count === 1 ? " result" : " results");
    } else if (noResults) {
      status.textContent = "No results found";
    } else {
      status.textContent = "";
    }
  }

  new MutationObserver(function () {
    clearTimeout(timer);
    timer = setTimeout(announce, 100);
  }).observe(results, { childList: true });
});
