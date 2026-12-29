import * as mq from "./mediaqueries";
import { closeMobileMenu } from "./mobileMenu.js";

function resizeObserver() {
  window.addEventListener("resize", () => {
    if (window.matchMedia(mq.minMD).matches) {
      closeMobileMenu();
    }
  });
}

if (document.readyState === "interactive") {
  resizeObserver();
} else {
  window.addEventListener("DOMContentLoaded", () => {
    resizeObserver();
  });
}
