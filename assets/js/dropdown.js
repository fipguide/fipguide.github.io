export const closeDropdown = (id) => {
  window.dispatchEvent(new CustomEvent("dropdown-close", { detail: id }));
};
