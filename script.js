(function () {
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");

  function setMenuOpen(open) {
    if (!menuButton || !nav) return;
    nav.classList.toggle("nav-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Toggle navigation");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("nav-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("nav-open")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
