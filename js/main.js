(function () {
  const site = window.SITE || {};
  const number = String(site.whatsapp || "").replace(/\D/g, "");

  function whatsappUrl(message) {
    const text = encodeURIComponent(message || site.defaultMessage || "");
    if (number) return "https://wa.me/" + number + "?text=" + text;
    return "https://wa.me/?text=" + text;
  }

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", whatsappUrl(el.getAttribute("data-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-whatsapp-number]").forEach(function (el) {
    el.textContent = site.whatsappDisplay || "06 12 42 53 90";
  });

  const banner = document.getElementById("banner");
  const bannerClose = document.querySelector(".banner-close");
  if (banner && bannerClose) {
    bannerClose.addEventListener("click", function () {
      banner.hidden = true;
      document.body.classList.add("banner-hidden");
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      const open = menu.classList.toggle("is-open");
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || menu.hidden) return;
      menu.classList.remove("is-open");
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    });
  }

})();
