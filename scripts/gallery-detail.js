export function initGalleryDetail(dialog) {
  const content = dialog.querySelector(".gallery-dialog-content");
  const closeButton = dialog.querySelector(".gallery-close");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let trigger;
  let source;
  let hero;
  let flight;
  let closing = false;

  function fly(from, to) {
    if (reducedMotion.matches || !from.width || !to.width || !to.height) return Promise.resolve();
    const still = hero.cloneNode(true);
    const art = hero.querySelector(".shot-art");
    if (art) still.querySelector(".shot-art").getContext("2d").drawImage(art, 0, 0);
    const video = (closing ? hero : source).querySelector("video");
    if (video?.videoWidth && video.readyState >= 2 && (closing || video.classList.contains("is-visible"))) {
      const frame = document.createElement("canvas");
      frame.width = video.videoWidth;
      frame.height = video.videoHeight;
      frame.getContext("2d").drawImage(video, 0, 0);
      frame.className = "gallery-photo";
      still.querySelector("video").replaceWith(frame);
    }
    still.classList.add("gallery-flight");
    still.setAttribute("aria-hidden", "true");
    Object.assign(still.style, {
      visibility: "visible",
      left: `${to.left}px`,
      top: `${to.top}px`,
      width: `${to.width}px`,
      height: `${to.height}px`,
    });
    dialog.append(still);
    hero.style.visibility = "hidden";
    const start = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    const duration = closing ? 525 : 665;
    const outline = getComputedStyle(source).getPropertyValue("--outline");
    // Keep an equal number of vertices for a continuous curved-to-flat morph.
    const points = outline.split(",").length;
    const span = points / 2 - 1;
    const flat = "polygon(" + Array.from({ length: points }, (_, i) =>
      (Math.min(i, points - i - 1) / span * 100) + "% " + (i <= span ? "0%" : "100%")
    ).join(",") + ")";
    const animation = still.animate([
      { transform: start, clipPath: closing ? flat : outline },
      { transform: "none", clipPath: closing ? outline : flat },
    ], {
      duration,
      easing: "cubic-bezier(.32,.32,.22,1)",
      fill: "both",
    });
    flight = animation;
    return animation.finished.catch(() => {}).finally(() => {
      still.remove();
      if (flight === animation) {
        hero.style.visibility = "";
        flight = null;
      }
    });
  }

  function open({ media, detail, sourceMedia, opener }) {
    if (dialog.open) return;
    hero = media;
    source = sourceMedia;
    trigger = opener;
    closing = false;
    content.replaceChildren(detail);
    const from = source.getBoundingClientRect();
    dialog.showModal();
    dialog.scrollTop = 0;
    const video = media.querySelector("video");
    if (video && !reducedMotion.matches) {
      video.muted = true;
      video.play().catch(() => {});
    }
    fly(from, hero.getBoundingClientRect());
  }

  async function close() {
    if (!dialog.open || closing) return;
    closing = true;
    hero.querySelector("video")?.pause();
    flight?.cancel();
    const from = hero.getBoundingClientRect();
    const to = source.getBoundingClientRect();
    if (from.top >= 0 && from.bottom <= innerHeight + 1 && to.top >= 0 && to.bottom <= innerHeight) {
      dialog.classList.add("is-closing");
      await fly(from, to);
    }
    if (dialog.open) dialog.close();
  }

  closeButton.addEventListener("click", close);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close();
  });
  content.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!event.target.closest('a[href^="#"]')) return;
    trigger = null;
    dialog.close();
  });
  dialog.addEventListener("close", () => {
    hero.querySelector("video")?.pause();
    content.replaceChildren();
    dialog.classList.remove("is-closing");
    flight?.cancel();
    trigger?.focus({ preventScroll: true });
  });

  return { open };
}
