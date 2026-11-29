import Alpine from "alpinejs";

Alpine.data("snackbar", () => ({
  isOpen: false,
  timer: null,

  async copyAnchorLink(anchor) {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + window.location.pathname + anchor,
      );
      this.show();
    } catch (error) {
      console.error("Fehler beim Kopieren des Textes:", error);
    }
  },

  show() {
    this.isOpen = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.close(), 5000);
  },

  close() {
    this.isOpen = false;
    clearTimeout(this.timer);
  },
}));
