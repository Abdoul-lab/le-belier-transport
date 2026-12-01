// LE BELIER TRANSPORT — scripts du site
// Signale que JavaScript est actif : les animations d'apparition ne masquent
// le contenu que dans ce cas (sans JS, tout reste visible).
document.documentElement.classList.add("js");

(function () {
  // Menu mobile
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!links.classList.contains("open"));
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    // Touche Échap : ferme le menu et rend le focus au bouton
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && links.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Année dans le pied de page
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Apparition au défilement
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // Présélection du service via l'URL (contact.html?service=fiscalite)
  var select = document.getElementById("service");
  if (select) {
    var s = new URLSearchParams(window.location.search).get("service");
    if (s) select.value = s;
  }

  // Formulaire de contact : validation côté navigateur.
  // Pour un envoi réel, renseigner l'attribut "action" du formulaire
  // (ex. Formspree, Netlify Forms ou un script serveur) — voir LISEZMOI.md.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.type === "checkbox" ? input.checked : input.value.trim() !== "";
        if (valid && input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        if (field) field.classList.toggle("error", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { ev.preventDefault(); return; }
      if (!form.getAttribute("action")) {
        ev.preventDefault();
        document.getElementById("form-success").classList.add("show");
        form.reset();
        window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
      }
    });
  }
})();
