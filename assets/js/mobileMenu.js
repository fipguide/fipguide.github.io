import {
  openOverlay,
  closeOverlay,
  addOverlayClickListener,
} from "./overlay.js";
import { trapFocus } from "./focusTrap.js";

let releaseFocusTrap;

function initMobileMenu() {
  const menuButton = document.querySelector(".o-nav__menu-button");
  const closeButton = document.querySelector(".o-nav__close-button");

  menuButton.addEventListener("click", () => {
    openMobileMenu();
  });

  closeButton.addEventListener("click", () => {
    closeMobileMenu();
  });

  addOverlayClickListener(closeMobileMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

function openMobileMenu() {
  const navContainer = document.querySelector(".o-header__nav");
  const menuButton = document.querySelector(".o-nav__menu-button");
  const nav = navContainer.querySelector("nav");

  navContainer.classList.add("o-header__nav--open");
  menuButton.setAttribute("aria-expanded", true);
  releaseFocusTrap = trapFocus(nav);
  openOverlay("mobileMenu");
}

export function closeMobileMenu() {
  const navContainer = document.querySelector(".o-header__nav");
  const menuButton = document.querySelector(".o-nav__menu-button");

  if (!navContainer.classList.contains("o-header__nav--open")) return;

  navContainer.classList.remove("o-header__nav--open");
  menuButton.setAttribute("aria-expanded", false);
  releaseFocusTrap?.();
  releaseFocusTrap = undefined;
  closeOverlay();
}

if (document.readyState === "interactive") {
  initMobileMenu();
} else {
  window.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
  });
}
