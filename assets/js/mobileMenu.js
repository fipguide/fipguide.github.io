import Alpine from "alpinejs";
import * as mq from "./mediaqueries.js";
import { closeOverlay, openOverlay } from "./overlay.js";

Alpine.data("mobileMenu", () => ({
  isOpen: false,

  open() {
    if (this.isOpen) return;

    this.isOpen = true;
    openOverlay("mobileMenu");
  },

  close() {
    if (!this.isOpen) return;

    this.isOpen = false;
    closeOverlay();
  },

  handleResize() {
    if (window.matchMedia(mq.minMD).matches) this.close();
  },
}));
