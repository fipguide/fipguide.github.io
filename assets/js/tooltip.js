/**
 * Instant tooltips for elements with a `title`.
 *
 * Every element with the `data-tooltip` attribute and a `title` attribute gets
 * a tooltip that appears immediately on hover, keyboard focus or touch, instead
 * of after the browser's tooltip delay. Use the `tooltip` partial to render
 * such an element. Elements created by scripts need the `a-tooltip` class, the
 * `data-tooltip` attribute and a `title`.
 *
 * The events are handled on the document, so elements added later, such as the
 * content of map popups, work as well. The tooltip is a single element attached
 * to the body and positioned with fixed coordinates, so it is not clipped by
 * scrollable containers. For an element wrapping over several lines, the
 * tooltip is placed relative to the line closest to the pointer. Without
 * JavaScript the native `title` tooltip remains.
 */

const selector = "[data-tooltip]";
const offset = 6;
const margin = 8;
let tooltip;
let activeTarget;

/**
 * Returns the shared tooltip element and creates it on first use.
 * @returns {HTMLElement}
 */
function getTooltip() {
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.className = "a-tooltip__bubble";
    tooltip.setAttribute("role", "tooltip");
    tooltip.hidden = true;
    document.body.append(tooltip);
  }
  return tooltip;
}

/**
 * Replaces the native `title` of a target with the instant tooltip and makes
 * the target focusable for keyboard users.
 * @param {HTMLElement} target
 */
function prepareTarget(target) {
  if (target.hasAttribute("title")) {
    target.dataset.tooltipText = target.getAttribute("title");
    target.removeAttribute("title");
    target.setAttribute("aria-description", target.dataset.tooltipText);
  }
  if (!target.hasAttribute("tabindex")) target.tabIndex = 0;
}

/**
 * Finds the tooltip target an event happened in.
 * @param {Event} event
 * @returns {HTMLElement | null}
 */
function findTarget(event) {
  return event.target instanceof Element
    ? event.target.closest(selector)
    : null;
}

/**
 * Calculates the distance between a point and a rectangle.
 * @param {DOMRect} rect
 * @param {{ x: number, y: number }} point
 * @returns {number} 0 if the point is inside the rectangle.
 */
function distanceTo(rect, point) {
  return Math.hypot(
    Math.max(rect.left - point.x, 0, point.x - rect.right),
    Math.max(rect.top - point.y, 0, point.y - rect.bottom),
  );
}

/**
 * Picks the part of the target the tooltip is anchored to. An element that
 * wraps over several lines consists of one rectangle per line. The one closest
 * to the pointer is used, or the first one without a pointer.
 * @param {HTMLElement} target
 * @param {{ x: number, y: number } | undefined} pointer
 * @returns {DOMRect}
 */
function pickRect(target, pointer) {
  const rects = [...target.getClientRects()];
  if (!rects.length) return target.getBoundingClientRect();
  if (!pointer) return rects[0];
  return rects.reduce((closest, rect) =>
    distanceTo(rect, pointer) < distanceTo(closest, pointer) ? rect : closest,
  );
}

/**
 * Returns the position of a pointer event.
 * @param {PointerEvent} event
 * @returns {{ x: number, y: number }}
 */
function pointerPosition(event) {
  return { x: event.clientX, y: event.clientY };
}

/**
 * Shows the tooltip above the target, or below it if there is no room above.
 * For a target wrapping over several lines, the tooltip is placed relative to
 * the line closest to the pointer. The tooltip is kept inside the viewport
 * horizontally.
 * @param {HTMLElement} target
 * @param {{ x: number, y: number }} [pointer] Pointer position, used to find
 * the line of a wrapped target.
 */
function showTooltip(target, pointer) {
  prepareTarget(target);
  if (!target.dataset.tooltipText) return;

  const element = getTooltip();
  activeTarget = target;
  element.textContent = target.dataset.tooltipText;
  element.hidden = false;

  const lineRect = pickRect(target, pointer);
  const { width, height } = element.getBoundingClientRect();
  const left = Math.min(
    Math.max(lineRect.left + lineRect.width / 2 - width / 2, margin),
    Math.max(window.innerWidth - width - margin, margin),
  );
  const above = lineRect.top - height - offset;
  const top = above >= margin ? above : lineRect.bottom + offset;

  element.style.left = `${left}px`;
  element.style.top = `${top}px`;
}

/**
 * Hides the tooltip.
 */
function hideTooltip() {
  if (!tooltip) return;
  tooltip.hidden = true;
  activeTarget = null;
}

for (const target of document.querySelectorAll(selector)) {
  prepareTarget(target);
}

document.addEventListener("pointerover", (event) => {
  const target = findTarget(event);
  if (target && event.pointerType !== "touch") {
    showTooltip(target, pointerPosition(event));
  }
});
document.addEventListener("pointerout", (event) => {
  const target = findTarget(event);
  if (target && !target.contains(event.relatedTarget)) hideTooltip();
});
document.addEventListener("pointerdown", (event) => {
  const target = findTarget(event);
  if (target && event.pointerType === "touch") {
    showTooltip(target, pointerPosition(event));
  } else if (activeTarget && !activeTarget.contains(event.target))
    hideTooltip();
});
document.addEventListener("focusin", (event) => {
  const target = findTarget(event);
  if (target) showTooltip(target);
});
document.addEventListener("focusout", (event) => {
  if (findTarget(event)) hideTooltip();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideTooltip();
});
window.addEventListener("scroll", hideTooltip, true);
