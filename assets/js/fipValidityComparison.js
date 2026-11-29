import Alpine from "alpinejs";
import { closeDropdown } from "./dropdown.js";

const ISSUER_KEY = "fipguide-issuer";

Alpine.data("fipValidityComparison", () => ({
  selectedIssuer: "",
  selectedIssuerLabel: "",
  selectedIssuerLogo: "",

  init() {
    const savedIssuer = localStorage.getItem(ISSUER_KEY);
    if (savedIssuer) this.selectIssuer(savedIssuer, false);
  },

  selectIssuer(slug, sync = true) {
    const option = this.$root.querySelector(`[data-fip-option="${slug}"]`);
    if (!option) return;

    this.selectedIssuer = slug;
    this.selectedIssuerLabel = option.textContent.trim();
    this.selectedIssuerLogo =
      option.querySelector("img")?.getAttribute("src") ?? "";

    const dropdownId = this.$root
      .querySelector("[data-fip-validity-button]")
      .id.replace(/-button$/, "");
    closeDropdown(dropdownId);

    if (!sync) return;

    localStorage.setItem(ISSUER_KEY, slug);
    window.dispatchEvent(
      new CustomEvent("fip-issuer-change", { detail: slug }),
    );
  },
}));
