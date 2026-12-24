const snackbar = document.getElementById("snackbar");
const snackbarHome = snackbar?.parentNode ?? null;
const snackbarNextSibling = snackbar?.nextSibling ?? null;

function initAnchorlinkEventListener() {
  const anchorLinks = document.querySelectorAll(".a-anchorlink__link");

  anchorLinks.forEach((element) => {
    element.addEventListener("click", () => {
      navigator.clipboard
        .writeText(
          window.location.origin +
            window.location.pathname +
            element.getAttribute("data-anchor"),
        )
        .then(() => showSnackbar())
        .catch((err) => {
          console.error("Fehler beim Kopieren des Textes:", err);
        });
    });
  });
}

function initSnackbarCloseListener() {
  const snackbarButton = document.getElementById("snackbar-button");
  snackbarButton?.addEventListener("click", () => closeSnackbar());
}

export function showSnackbar(element = snackbar) {
  if (!element) return;

  const openDialog = document.querySelector("dialog[open]");
  if (openDialog && element.parentNode !== openDialog) {
    openDialog.append(element);
  } else if (
    !openDialog &&
    snackbarHome &&
    element.parentNode !== snackbarHome
  ) {
    snackbarHome.insertBefore(element, snackbarNextSibling);
  }

  element.setAttribute("aria-hidden", "false");
  element.classList.add("a-snackbar--show");
  if (element.showPopover) element.showPopover();

  setTimeout(() => closeSnackbar(element), 5000);
}

export function closeSnackbar(element = snackbar) {
  if (!element) return;

  element.setAttribute("aria-hidden", "true");
  element.classList.remove("a-snackbar--show");
  if (element.hidePopover && element.matches(":popover-open")) {
    element.hidePopover();
  }
  if (snackbarHome && element.parentNode !== snackbarHome) {
    snackbarHome.insertBefore(element, snackbarNextSibling);
  }
}

if (document.readyState === "interactive") {
  if (document.querySelectorAll(".a-anchorlink__link").length) {
    initAnchorlinkEventListener();
  }
  initSnackbarCloseListener();
} else {
  window.addEventListener("DOMContentLoaded", () => {
    if (document.querySelectorAll(".a-anchorlink__link").length) {
      initAnchorlinkEventListener();
    }
    initSnackbarCloseListener();
  });
}
