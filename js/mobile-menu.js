document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenuPanel");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");

  if (!menuToggle || !mobileMenu || !mobileMenuClose || !mobileMenuBackdrop) return;

  const closeMobileMenu = (restoreFocus = true) => {
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    mobileMenu.setAttribute("inert", "");
    mobileMenuBackdrop.classList.remove("is-visible");
    mobileMenuBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("mobile-menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    if (restoreFocus) menuToggle.focus();
  };

  const openMobileMenu = () => {
    mobileMenu.removeAttribute("inert");
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    mobileMenuBackdrop.classList.add("is-visible");
    mobileMenuBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("mobile-menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    mobileMenuClose.focus();
  };

  menuToggle.addEventListener("click", () => {
    if (mobileMenu.classList.contains("is-open")) closeMobileMenu();
    else openMobileMenu();
  });

  mobileMenuClose.addEventListener("click", () => closeMobileMenu());
  mobileMenuBackdrop.addEventListener("click", () => closeMobileMenu());

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100 && mobileMenu.classList.contains("is-open")) {
      closeMobileMenu(false);
    }
  });
});
