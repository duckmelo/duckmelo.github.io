function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

export function initShowreel(root) {
  const sticky = root?.querySelector(".reel-sticky");
  const chapters = Array.from(root?.querySelectorAll(".reel-chapter") ?? []);
  if (!sticky || chapters.length === 0) return;

  const dots = Array.from(root.querySelectorAll(".reel-dot"));
  const next = root.querySelector(".reel-next");
  const current = root.querySelector("#reel-current");
  const total = root.querySelector("#reel-total");
  const progressMeter = root.querySelector(".reel-progress");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const count = chapters.length;
  let activeIndex = -1;
  let pointer = null;
  let frame = 0;

  function setActive(index) {
    if (index === activeIndex) return;
    if (chapters[activeIndex]?.contains(document.activeElement)) {
      dots[index]?.focus({ preventScroll: true });
    }
    activeIndex = index;

    chapters.forEach((chapter, chapterIndex) => {
      const active = chapterIndex === index;
      chapter.classList.toggle("is-active", active);
      chapter.setAttribute("aria-hidden", String(!active));
      chapter.inert = !active;
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
    if (current) current.textContent = String(index + 1).padStart(2, "0");
    next?.setAttribute("aria-disabled", String(index === count - 1));
  }

  function geometry() {
    const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
    return {
      offset: root.getBoundingClientRect().top - stickyTop,
      distance: Math.max(0, root.clientHeight - sticky.clientHeight),
    };
  }

  function render() {
    frame = 0;
    const { offset, distance } = geometry();
    let index = Math.max(0, activeIndex);
    let progress = index / Math.max(1, count - 1);
    let shotProgress = 0;
    if (distance > 0) {
      progress = clamp(-offset / distance, 0, 1);
      const shot = progress * count;
      index = Math.min(count - 1, Math.floor(shot));
      shotProgress = shot - index;
    }

    let pointerX = 0;
    let pointerY = 0;
    if (pointer && !motion.matches) {
      const bounds = sticky.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        pointerX = clamp((pointer.x - bounds.left) / bounds.width * 2 - 1, -1, 1);
        pointerY = clamp((pointer.y - bounds.top) / bounds.height * 2 - 1, -1, 1);
      }
    }

    setActive(index);
    root.style.setProperty("--reel-progress", progress.toFixed(4));
    root.style.setProperty("--shot-progress", motion.matches ? "0" : shotProgress.toFixed(4));
    root.style.setProperty("--pointer-x", pointerX.toFixed(4));
    root.style.setProperty("--pointer-y", pointerY.toFixed(4));
    if (progressMeter instanceof HTMLProgressElement) {
      progressMeter.value = progress * progressMeter.max;
    } else if (progressMeter?.getAttribute("role") === "progressbar") {
      progressMeter.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function goTo(index) {
    if (index < 0 || index >= count) return;
    const { offset, distance } = geometry();
    if (!distance) {
      setActive(index);
      schedule();
      return;
    }
    // Land inside each chapter so rounding or a viewport resize cannot put it on the wrong side of a cut.
    const chapterProgress = index === 0 ? 0 : (index + 0.5) / count;
    window.scrollTo({
      top: window.scrollY + offset + chapterProgress * distance,
      behavior: motion.matches ? "instant" : "smooth",
    });
  }

  if (total) total.textContent = String(count).padStart(2, "0");
  dots.forEach((dot, index) => dot.addEventListener("click", () => goTo(index)));
  next?.addEventListener("click", (event) => {
    event.preventDefault();
    goTo(activeIndex + 1);
  });

  function resetPointer() {
    pointer = null;
    schedule();
  }

  sticky.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || motion.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  }, { passive: true });
  sticky.addEventListener("pointerleave", resetPointer);
  sticky.addEventListener("pointercancel", resetPointer);
  motion.addEventListener("change", resetPointer);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  const resizeObserver = new ResizeObserver(schedule);
  resizeObserver.observe(root);
  resizeObserver.observe(sticky);
  render();
}
