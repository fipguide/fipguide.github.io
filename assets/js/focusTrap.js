const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function getFocusableElements(container) {
  return [...container.querySelectorAll(focusableSelector)].filter(
    (element) =>
      element.getClientRects().length > 0 &&
      !element.matches(":disabled") &&
      !element.closest('[aria-hidden="true"], [inert]'),
  );
}

export function trapFocus(container) {
  const returnFocusTo = document.activeElement;

  const focusFirst = () => {
    const focusableElements = getFocusableElements(container);
    (focusableElements[0] || container).focus();
  };

  const handleKeydown = (event) => {
    if (event.key !== "Tab") return;

    const focusableElements = getFocusableElements(container);
    if (focusableElements.length === 0) {
      event.preventDefault();
      container.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const handleFocusIn = (event) => {
    if (!container.contains(event.target)) {
      focusFirst();
    }
  };

  if (!container.hasAttribute("tabindex")) {
    container.setAttribute("tabindex", "-1");
  }

  document.addEventListener("keydown", handleKeydown);
  document.addEventListener("focusin", handleFocusIn);
  focusFirst();

  return () => {
    document.removeEventListener("keydown", handleKeydown);
    document.removeEventListener("focusin", handleFocusIn);

    if (container.getAttribute("tabindex") === "-1") {
      container.removeAttribute("tabindex");
    }

    if (returnFocusTo instanceof HTMLElement) {
      returnFocusTo.focus();
    }
  };
}
