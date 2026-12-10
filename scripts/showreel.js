export function initShowreel(root) {
  const chapters = Array.from(root?.querySelectorAll(".reel-chapter") ?? []);
  if (chapters.length === 0) return;

  const dots = Array.from(root.querySelectorAll(".reel-dot"));
  const previous = root.querySelector(".reel-prev");
  const next = root.querySelector(".reel-next");
  const play = root.querySelector(".reel-play");
  const playLabel = play?.querySelector(".reel-play-label");
  const current = root.querySelector("#reel-current");
  const total = root.querySelector("#reel-total");
  const meter = root.querySelector(".reel-progress");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const visibilityThreshold = 0.3;
  const lastIndex = chapters.length - 1;
  let totalTime = 0;
  const timings = chapters.map((chapter) => {
    const seconds = Number(chapter.dataset.seconds);
    const duration = (Number.isFinite(seconds) && seconds > 0 ? seconds : 4) * 1000;
    const timing = { start: totalTime, duration };
    totalTime += duration;
    return timing;
  });

  let activeIndex = 0;
  let elapsed = 0;
  let requestedPlayback = !reducedMotion.matches;
  let inViewport = false;
  let finished = false;
  let previousTimestamp = null;
  let frame = null;

  function updateProgress() {
    const { start, duration } = timings[activeIndex];
    const shot = (elapsed / duration).toFixed(4);
    const progress = (start + elapsed) / totalTime;
    root.style.setProperty("--shot-progress", shot);
    root.style.setProperty("--reel-progress", progress.toFixed(4));
    dots[activeIndex]?.style.setProperty("--dot-progress", shot);
    if (meter instanceof HTMLProgressElement) {
      meter.value = progress * meter.max;
    } else if (meter?.getAttribute("role") === "progressbar") {
      meter.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    }
  }

  function show(index) {
    if (index !== activeIndex && chapters[activeIndex].contains(document.activeElement)) {
      dots[index]?.focus({ preventScroll: true });
    }
    activeIndex = index;
    elapsed = 0;
    finished = false;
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
      dot.style.setProperty("--dot-progress", dotIndex < index ? "1" : "0");
    });
    if (current) current.textContent = String(index + 1).padStart(2, "0");
    previous?.setAttribute("aria-disabled", String(index === 0));
    next?.setAttribute("aria-disabled", String(index === lastIndex));
    updateProgress();
  }

  function canAdvance() {
    return requestedPlayback && inViewport && !document.hidden && !finished;
  }

  function syncPlayback() {
    const advancing = canAdvance();
    const playing = String(advancing);
    if (root.dataset.playing !== playing) root.dataset.playing = playing;
    if (play) {
      const state = finished ? "replay" : requestedPlayback ? "pause" : "play";
      const labels = { replay: "重播", pause: "暂停", play: "播放" };
      play.dataset.state = state;
      play.setAttribute("aria-label", `${labels[state]}放映`);
      if (playLabel) playLabel.textContent = labels[state];
    }
    if (advancing) {
      if (frame === null) frame = requestAnimationFrame(tick);
      return;
    }
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previousTimestamp = null;
  }

  function tick(timestamp) {
    frame = null;
    if (!canAdvance()) {
      syncPlayback();
      return;
    }

    const { duration } = timings[activeIndex];
    if (previousTimestamp !== null) elapsed = Math.min(duration, elapsed + timestamp - previousTimestamp);
    previousTimestamp = timestamp;

    if (elapsed === duration && activeIndex < lastIndex) {
      show(activeIndex + 1);
    } else {
      updateProgress();
    }
    if (elapsed === duration && activeIndex === lastIndex) {
      finished = true;
      requestedPlayback = false;
      syncPlayback();
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  function select(index) {
    if (index < 0 || index > lastIndex) return;
    requestedPlayback = false;
    show(index);
    syncPlayback();
  }

  dots.forEach((dot, index) => dot.addEventListener("click", () => select(index)));
  previous?.addEventListener("click", () => select(activeIndex - 1));
  next?.addEventListener("click", () => select(activeIndex + 1));
  play?.addEventListener("click", () => {
    if (finished) show(0);
    requestedPlayback = !requestedPlayback;
    syncPlayback();
  });
  root.addEventListener("focusin", (event) => {
    if (!chapters[activeIndex].contains(event.target)) return;
    requestedPlayback = false;
    syncPlayback();
  });
  document.addEventListener("visibilitychange", syncPlayback);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) requestedPlayback = false;
    syncPlayback();
  });
  const observer = new IntersectionObserver(([entry]) => {
    inViewport = entry.isIntersecting && entry.intersectionRatio >= visibilityThreshold;
    syncPlayback();
  }, { threshold: visibilityThreshold });

  if (total) total.textContent = String(chapters.length).padStart(2, "0");
  show(0);
  syncPlayback();
  observer.observe(root);
}
