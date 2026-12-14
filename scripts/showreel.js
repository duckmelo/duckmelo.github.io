export function initShowreel(root, { onScene } = {}) {
  const chapters = Array.from(root?.querySelectorAll(".reel-chapter") ?? []);
  if (chapters.length === 0) return;

  const previous = root.querySelector(".reel-prev");
  const next = root.querySelector(".reel-next");
  const play = root.querySelector(".reel-play");
  const playLabel = play?.querySelector(".reel-play-label");
  const current = root.querySelector("#reel-current");
  const total = root.querySelector("#reel-total");
  const seeker = root.querySelector("#reel-seeker");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const visibilityThreshold = 0.3;
  const lastIndex = chapters.length - 1;
  let totalTime = 0;
  const timings = chapters.map((chapter) => {
    const seconds = Number(chapter.dataset.seconds);
    const duration = (Number.isFinite(seconds) && seconds > 0 ? seconds : 4) * 1000;
    const video = chapter.querySelector(".reel-video");
    const delay = Number(chapter.dataset.posterSeconds || 0) * 1000;
    const timing = { start: totalTime, duration, video, delay };
    totalTime += duration;
    return timing;
  });

  let activeIndex = 0;
  let elapsed = 0;
  let requestedPlayback = !reducedMotion.matches;
  let inViewport = false;
  let projectPlaying = false;
  let held = false;
  let finished = false;
  let previousTimestamp = null;
  let frame = null;
  let visibleState;
  let blocked = false;

  function syncVideo() {
    const { video, delay } = timings[activeIndex];
    if (!video || video.error) return;
    if (elapsed < delay || !canAdvance()) {
      if (!video.paused) video.pause();
    } else if (video.paused && !video.ended && !blocked) {
      video.play().catch(error => {
        if (error.name === "AbortError" || video !== timings[activeIndex].video) return;
        if (error.name === "NotAllowedError") {
          blocked = true;
          pause();
        }
      });
    }
  }

  function updateVisibleScene() {
    const index = activeIndex;
    const { start, duration } = timings[index];
    const shotProgress = elapsed / duration;
    const progress = (start + elapsed) / totalTime;
    if (visibleState?.index !== index) {
      const currentVideo = timings[index].video;
      if (currentVideo && !currentVideo.src) currentVideo.src = currentVideo.dataset.src;
      root.dataset.scene = String(index);
      chapters.forEach((chapter, chapterIndex) => {
        const active = chapterIndex === index;
        const distance = Math.abs(chapterIndex - index);
        const nearby = Math.min(distance, chapters.length - distance) <= 1;
        chapter.classList.toggle("is-active", active);
        chapter.classList.toggle("is-nearby", nearby);
        chapter.setAttribute("aria-hidden", String(!nearby));
        chapter.inert = !nearby;
        const tile = chapter.querySelector(".gallery-tile");
        tile.tabIndex = active ? 0 : -1;
      });
      if (current) current.textContent = String(index + 1).padStart(2, "0");
      previous?.setAttribute("aria-disabled", String(index === 0));
      next?.setAttribute("aria-disabled", String(index === lastIndex));
    }

    const { video, delay } = timings[index];
    if (video) {
      const keepFrame = video.seeking && video.classList.contains("is-visible");
      video.classList.toggle("is-visible", elapsed >= delay && (video.readyState >= 2 || keepFrame) && !video.error);
    }

    if (seeker) {
      seeker.style.setProperty("--reel-progress", progress.toFixed(4));
      seeker.value = String(Math.round(progress * 1000));
      seeker.setAttribute("aria-valuetext", Math.round(progress * 100) + "%");
    }

    if (visibleState?.index === index && visibleState.progress === progress) return;
    visibleState = { index, shotProgress, progress };
    onScene?.(visibleState);
  }

  function setScene(index, position = 0) {
    const previousVideo = timings[activeIndex].video;
    previousVideo?.pause();
    // Keep the outgoing frame while the previous panel glides to the side.
    activeIndex = index;
    elapsed = Math.min(position, timings[index].duration);
    previousTimestamp = null;
    const { video, delay } = timings[index];
    if (video) {
      if (!video.src) video.src = video.dataset.src;
      if (elapsed > delay && video.readyState === 0) video.preload = "auto";
      video.currentTime = Math.max(0, elapsed - delay) / 1000;
    }
    finished = index === lastIndex && elapsed === timings[index].duration;
  }

  function canAdvance() {
    return requestedPlayback && inViewport && !projectPlaying && !held && !document.hidden && !finished;
  }

  function syncPlayback() {
    syncVideo();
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

    const { duration, video, delay } = timings[activeIndex];
    if (video && !video.error && elapsed >= delay) {
      elapsed = video.ended ? duration : Math.min(duration, delay + video.currentTime * 1000);
    } else if (previousTimestamp !== null) {
      const limit = video && !video.error ? delay : duration;
      elapsed = Math.min(limit, elapsed + timestamp - previousTimestamp);
    }
    previousTimestamp = timestamp;

    if (elapsed === duration) {
      if (activeIndex < lastIndex) {
        setScene(activeIndex + 1);
      } else {
        finished = true;
        requestedPlayback = false;
      }
    }
    updateVisibleScene();
    syncVideo();
    if (!canAdvance()) syncPlayback();
    else if (frame === null) frame = requestAnimationFrame(tick);
  }

  function select(index) {
    if (!Number.isInteger(index) || index < 0 || index > lastIndex) return;
    if (finished && !reducedMotion.matches) requestedPlayback = true;
    setScene(index);
    syncPlayback();
    updateVisibleScene();
  }

  function pause() {
    requestedPlayback = false;
    syncPlayback();
  }

  function hold(value) {
    if (held === value) return;
    held = value;
    syncPlayback();
  }

  previous?.addEventListener("click", () => select(activeIndex - 1));
  next?.addEventListener("click", () => select(activeIndex + 1));
  play?.addEventListener("click", () => {
    blocked = false;
    if (finished) setScene(0);
    requestedPlayback = projectPlaying || !requestedPlayback;
    if (projectPlaying) document.querySelectorAll("#modules video").forEach(video => video.pause());
    syncPlayback();
    updateVisibleScene();
  });
  seeker?.addEventListener("input", () => {
    const time = Math.max(0, Math.min(1000, seeker.valueAsNumber)) / 1000 * totalTime;
    if (!Number.isFinite(time)) return;
    const match = timings.findIndex(({ start, duration }) => time < start + duration);
    const index = match === -1 ? lastIndex : match;
    requestedPlayback = false;
    setScene(index, match === -1 ? timings[index].duration : time - timings[index].start);
    syncPlayback();
    updateVisibleScene();
  });
  root.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible") && event.target.closest(".reel-chapter, .gallery-caption")) pause();
  });
  for (const { video } of timings) {
    video?.addEventListener("loadeddata", updateVisibleScene);
    video?.addEventListener("seeked", updateVisibleScene);
    video?.addEventListener("error", updateVisibleScene);
  }
  const projects = document.getElementById("modules");
  function syncProjects() {
    projectPlaying = [...projects.querySelectorAll("video")].some(video => !video.paused);
    syncPlayback();
  }
  projects?.addEventListener("play", syncProjects, true);
  projects?.addEventListener("pause", syncProjects, true);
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
  syncPlayback();
  updateVisibleScene();
  observer.observe(root);
  return { select, pause, hold };
}
