import Alpine from "alpinejs";
import * as mq from "./mediaqueries.js";
import { closeOverlay, openOverlay } from "./overlay.js";

Alpine.data("contentNavigation", () => ({
  isOpen: false,
  isMobile: window.matchMedia(mq.maxMD).matches,
  isDragging: false,
  startY: 0,

  open() {
    if (this.isOpen) return;

    this.isOpen = true;
    openOverlay("contentNavigation");
  },

  close() {
    if (!this.isOpen) return;

    this.isOpen = false;
    closeOverlay();
  },

  toggle() {
    this.isOpen ? this.close() : this.open();
  },

  handleResize() {
    const wasMobile = this.isMobile;
    this.isMobile = window.matchMedia(mq.maxMD).matches;

    if (wasMobile !== this.isMobile) this.close();
  },

  dragStart(event) {
    this.startY = event.clientY || event.touches?.[0].clientY;
    this.isDragging = true;
  },

  dragMove(event) {
    if (!this.isDragging) return;

    event.preventDefault();
    const currentY = event.clientY || event.touches?.[0].clientY;
    const deltaY = this.startY - currentY;

    if (!this.isOpen && deltaY > 50) this.open();
    if (this.isOpen && deltaY < -50) this.close();
  },

  dragEnd() {
    this.isDragging = false;
  },

  handleClick(event) {
    if (this.isMobile && event.target.closest(".o-aside__toc-link")) {
      this.close();
    }
  },
}));
