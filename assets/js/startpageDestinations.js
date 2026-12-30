const INTERVAL_MS = 5500;
const TRANSITION_MS = 250;
const RESIZE_MS = 350;
const FADE_MS = 1000;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function isConstrainedConnection() {
  const connection = navigator.connection;
  if (!connection) return false;
  return (
    connection.saveData === true ||
    ["slow-2g", "2g"].includes(connection.effectiveType)
  );
}

function initStartpageDestinations() {
  const root = document.querySelector("[data-startpage-destination]");
  const slides = document.querySelector(".o-startpage__slides");
  if (!root || !slides) return;

  const link = root.querySelector("[data-startpage-destination-link]");
  const word = root.querySelector(".o-startpage__destination-word");
  const text = root.querySelector("[data-startpage-destination-text]");
  const flag = root.querySelector("[data-startpage-destination-flag]");
  const controls = root.querySelector(".o-startpage__destination-controls");
  const toggleButton = root.querySelector(
    "[data-startpage-destination-toggle]",
  );
  const nextButton = root.querySelector("[data-startpage-destination-next]");

  const destinations = Array.from(
    root.querySelectorAll("[data-startpage-destination-list] a"),
  ).map((anchor) => ({
    href: anchor.getAttribute("href"),
    phrase: anchor.dataset.phrase,
    flag: anchor.dataset.flag,
    image: anchor.dataset.image,
    srcset: anchor.dataset.srcset,
    initial: "initial" in anchor.dataset,
  }));

  if (destinations.length === 0) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const slideCache = new Map();
  const imageSizes = slides.dataset.sizes;
  const leavingTimers = new Map();

  let queue = [];
  let current = null;
  let activeSlide = null;
  let timer = null;
  let token = 0;
  let userPaused = reducedMotion.matches;
  let hovering = false;
  let focused = false;
  const constrained = isConstrainedConnection();

  function peek() {
    if (queue.length === 0) {
      queue = shuffle(destinations);
      if (queue.length > 1 && queue[0] === current) {
        const last = queue.length - 1;
        [queue[0], queue[last]] = [queue[last], queue[0]];
      }
    }
    return queue[0];
  }

  function take() {
    const destination = peek();
    queue.shift();
    return destination;
  }

  function whenLoaded(img) {
    if (img.complete) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  }

  function adoptInitialSlide(destination) {
    const img = slides.querySelector("[data-startpage-initial-slide]");
    if (!img || !destination?.initial) return;
    slideCache.set(destination, { img, ready: whenLoaded(img) });
    activeSlide = img;
  }

  function loadSlide(destination) {
    if (!destination.image) return null;
    if (slideCache.has(destination)) return slideCache.get(destination);

    const img = document.createElement("img");
    img.className = "o-startpage__slide";
    img.alt = "";
    img.decoding = "async";
    img.sizes = imageSizes;
    img.srcset = destination.srcset;
    img.src = destination.image;

    const entry = {
      img,
      ready: whenLoaded(img),
    };

    slides.append(img);
    slideCache.set(destination, entry);
    return entry;
  }

  function retireSlide(img) {
    if (!img) return;
    img.classList.remove("is-active");
    img.classList.add("is-leaving");
    leavingTimers.set(
      img,
      setTimeout(() => img.classList.remove("is-leaving"), FADE_MS),
    );
  }

  function activateSlide(destination, currentToken) {
    const entry = loadSlide(destination);
    if (!entry) return Promise.resolve();

    return entry.ready.then(() => {
      if (currentToken !== token) return;
      if (activeSlide === entry.img) return;
      retireSlide(activeSlide);
      clearTimeout(leavingTimers.get(entry.img));
      entry.img.classList.remove("is-leaving");
      entry.img.classList.add("is-active");
      activeSlide = entry.img;
    });
  }

  function applyText(destination) {
    text.textContent = destination.phrase;
    link.href = destination.href;
    if (destination.flag) {
      flag.src = destination.flag;
      flag.hidden = false;
    } else {
      flag.hidden = true;
    }
  }

  function animateResize(before, after) {
    const sameWidth = before.width === after.width;
    const sameLines = Math.abs(before.height - after.height) <= 2;
    if (sameWidth && sameLines) return Promise.resolve();

    if (sameLines) {
      link.classList.add("is-resizing");
      return link
        .animate(
          [{ width: `${before.width}px` }, { width: `${after.width}px` }],
          { duration: RESIZE_MS, easing: "ease-in-out" },
        )
        .finished.finally(() => {
          link.classList.remove("is-resizing");
        });
    }

    link.classList.add("is-resizing-height");
    return link
      .animate(
        [
          { width: `${before.width}px`, height: `${before.height}px` },
          { width: `${after.width}px`, height: `${after.height}px` },
        ],
        { duration: RESIZE_MS, easing: "ease-in-out" },
      )
      .finished.finally(() => {
        link.classList.remove("is-resizing-height");
      });
  }

  async function show(destination, animate) {
    const currentToken = ++token;
    current = destination;
    const slideReady = activateSlide(destination, currentToken);

    if (animate && !reducedMotion.matches) {
      await word.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-0.4em)" },
        ],
        { duration: TRANSITION_MS, easing: "ease-in", fill: "forwards" },
      ).finished;
      if (currentToken !== token) return;
      const before = link.getBoundingClientRect();
      applyText(destination);
      const after = link.getBoundingClientRect();
      const fadeIn = word.animate(
        [
          { opacity: 0, transform: "translateY(0.4em)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: TRANSITION_MS, easing: "ease-out", fill: "forwards" },
      ).finished;
      const resize = animateResize(before, after);
      await Promise.all([fadeIn, resize]);
      word.getAnimations().forEach((animation) => animation.cancel());
    } else {
      applyText(destination);
    }

    await slideReady;
    if (currentToken === token) loadSlide(peek());
  }

  function isPaused() {
    return constrained || userPaused || hovering || focused || document.hidden;
  }

  function schedule() {
    clearTimeout(timer);
    timer = null;
    if (isPaused()) return;
    timer = setTimeout(async () => {
      await show(take(), true);
      schedule();
    }, INTERVAL_MS);
  }

  function updateToggle() {
    const state = userPaused ? "paused" : "playing";
    toggleButton.dataset.state = state;
    toggleButton.setAttribute(
      "aria-label",
      userPaused
        ? toggleButton.dataset.labelPlay
        : toggleButton.dataset.labelPause,
    );
  }

  toggleButton.addEventListener("click", () => {
    userPaused = !userPaused;
    updateToggle();
    schedule();
  });

  nextButton.addEventListener("click", async () => {
    clearTimeout(timer);
    await show(take(), true);
    schedule();
  });

  link.addEventListener("mouseenter", () => {
    hovering = true;
    schedule();
  });
  link.addEventListener("mouseleave", () => {
    hovering = false;
    schedule();
  });
  link.addEventListener("focus", () => {
    focused = true;
    schedule();
  });
  link.addEventListener("blur", () => {
    focused = false;
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);

  const initial = destinations.find((destination) => destination.initial);
  adoptInitialSlide(initial);

  if (constrained) {
    const only = initial ?? destinations[0];
    current = only;
    applyText(only);
    activateSlide(only, token);
    return;
  }

  controls.hidden = false;
  updateToggle();
  show(initial ?? take(), false).then(schedule);
}

initStartpageDestinations();
