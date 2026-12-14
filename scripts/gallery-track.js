import { createGallerySurface } from "./gallery-surface.js?v=ribbon";

const segments = 88;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const smooth = value => value * value * (3 - 2 * value);

function chapterData(chapter) {
  return {
    chapter,
    poster: chapter.querySelector(".gallery-photo, .shot-art"),
    video: chapter.querySelector(".reel-video"),
    vertices: new Float32Array((segments + 1) * 10),
    blend: 0,
    visible: false,
  };
}

// Sample one continuous profile in stage space. Adjacent works share the same
// tangent, even as the leading edge lifts and the trailing edge folds away.
function bendPanel(panel, offset, view, bend, pointer) {
  const { width, height, cardWidth, cardHeight, pitch, curvature } = view;
  const { vertices, chapter } = panel;
  const velocity = bend.speed;
  const wave = curvature * (1 + Math.abs(velocity) * .43 + bend.opening * .38);
  const center = width * .5 + cardWidth * (.032 * pointer.pan - .078 * curvature ** 2);
  const horizon = height * (.50 + pointer.rise * .025);
  const span = offset * pitch / cardWidth;
  const focus = smooth(clamp(1 - Math.abs(offset) * .94, 0, 1));
  let left = Infinity;
  let right = -Infinity;
  let top = Infinity;
  let bottom = -Infinity;
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const x = span + u - .5;
    const phase = x + velocity * .055 + pointer.pan * .085;
    const crest = Math.exp(-(((phase + .24) / .44) ** 2));
    const trough = Math.exp(-(((phase - .62) / .45) ** 2));
    const slope = Math.tanh(phase * 1.9);
    const depth = .17 * crest - .13 * trough - .075 * slope;
    const scale = 1 - curvature * .025 + wave * depth;
    // Expand the foreground along both axes so the image keeps its proportions.
    const perspective = .078 * (Math.cos(x * 2.6) - .2675);
    const fold = Math.sin(phase * 4.4) * velocity;
    const midX = center + cardWidth * (x + curvature * (perspective + .014 * fold));
    const midY = horizon - cardHeight * curvature * (.078 * Math.tanh(x * .82) + .026 * velocity * crest);
    const wing = smooth(clamp(Math.abs(phase - .08) / 1.12, 0, 1));
    const lean = cardWidth * curvature * (.018 - .012 * slope + .016 * pointer.pan - .22 * velocity * wing);
    const halfHeight = cardHeight * scale * .5;
    const light = (.76 + focus * .24) * (1 - .14 * trough * curvature + .05 * fold);
    const k = i * 10;
    vertices[k] = midX - lean * .5;
    vertices[k + 1] = midY - halfHeight;
    vertices[k + 2] = u;
    vertices[k + 3] = 0;
    vertices[k + 4] = light;
    vertices[k + 5] = midX + lean * .5;
    vertices[k + 6] = midY + halfHeight;
    vertices[k + 7] = u;
    vertices[k + 8] = 1;
    vertices[k + 9] = light;
    left = Math.min(left, midX - Math.abs(lean) * .5);
    right = Math.max(right, midX + Math.abs(lean) * .5);
    top = Math.min(top, midY - halfHeight);
    bottom = Math.max(bottom, midY + halfHeight);
  }

  // The keyboard and pointer targets follow the projected edges.
  const w = right - left;
  const h = bottom - top;
  const points = [];
  function point(index) {
    const x = (vertices[index] - left) / w;
    const y = (vertices[index + 1] - top) / h;
    return (x * 100).toFixed(2) + "% " + (y * 100).toFixed(2) + "%";
  }
  for (let i = 0; i <= segments; i += 4) points.push(point(i * 10));
  for (let i = segments; i >= 0; i -= 4) points.push(point(i * 10 + 5));
  chapter.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${w / cardWidth}, ${h / cardHeight})`;
  chapter.style.setProperty("--outline", "polygon(" + points.join(",") + ")");
  chapter.style.setProperty("--light", (.66 + .34 * focus).toFixed(3));
  chapter.classList.toggle("is-before", offset < 0);
  const space = offset < 0 ? vertices[segments * 10 + 5] : width - vertices[5];
  const side = smooth(clamp((Math.abs(offset) - .47) / .4, 0, 1)) * smooth(clamp((space - 120) / 36, 0, 1));
  const front = smooth(clamp(1 - Math.abs(offset) / .33, 0, 1));
  chapter.style.setProperty("--side", side.toFixed(3));
  chapter.style.setProperty("--front", front.toFixed(3));
  const onLeft = offset > .4;
  const end = onLeft ? 0 : segments;
  const insetX = onLeft ? vertices[5] - left : right - vertices[end * 10 + 5];
  const insetY = bottom - vertices[(onLeft ? 7 : segments - 7) * 10 + 6];
  chapter.style.setProperty("--inset", (insetX * cardWidth / w).toFixed(2) + "px");
  chapter.style.setProperty("--edge", (insetY * cardHeight / h).toFixed(2) + "px");
}

export function initGalleryTrack(stage, { select, hold }) {
  const track = stage.querySelector(".reel-chapters");
  const floor = stage.querySelector(".gallery-floor");
  const panels = Array.from(track.querySelectorAll(".reel-chapter"), chapterData);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, pan: 0, rise: 0, lastMove: -Infinity };
  const bend = { speed: 0, opening: reducedMotion.matches ? 0 : 1 };
  const view = {};
  let index = 0;
  let position = 0;
  let target = 0;
  let velocity = 0;
  let frame = null;
  let lastFrame = 0;
  let geometryDirty = true;
  let gesture = null;
  let suppressClick = false;
  let wheelPosition = null;
  let wheelEnd;

  function wrap(distance) {
    return distance - Math.round(distance / panels.length) * panels.length;
  }

  function schedule() {
    if (frame === null) frame = requestAnimationFrame(update);
  }

  const surface = createGallerySurface(track, panels, schedule);

  function measure() {
    const width = track.clientWidth;
    const height = track.clientHeight;
    if (!width || !height) return;
    const narrow = clamp((1200 - width) / 800, 0, 1);
    const portrait = smooth(clamp((height / width - .53) / .32, 0, 1));
    const span = .457 + Math.max(.375 * narrow * narrow, .264 * portrait);
    const cardWidth = Math.min(width * span, height * 1.30);
    const cardHeight = cardWidth * 9 / 16;
    const pitch = cardWidth + clamp(cardWidth * .016, 7, 18);
    const curvature = (reducedMotion.matches ? .7 : 1) * (1 - Math.max(.56 * narrow * narrow, .24 * portrait));
    Object.assign(view, { width, height, cardWidth, cardHeight, pitch, curvature });
    track.style.setProperty("--panel-width", cardWidth + "px");
    surface?.resize(width, height, cardWidth, cardHeight);
    geometryDirty = true;
    schedule();
  }

  function render(elapsed) {
    const curved = surface?.available();
    let fading = false;
    if (curved) surface.begin(pointer);
    if (geometryDirty) floor.style.setProperty("--gallery-orbit", (-position % 1).toFixed(4));
    panels.forEach((panel, i) => {
      const offset = wrap(i - position);
      if (geometryDirty) {
        const visible = Math.abs(offset) <= view.width / (2 * view.pitch) + .75;
        panel.chapter.classList.toggle("is-in-range", visible);
        panel.visible = visible;
        if (visible) bendPanel(panel, offset, view, bend, pointer);
      }
      if (!panel.visible || !curved) return;
      const showing = panel.video?.classList.contains("is-visible");
      const blend = showing ? 1 : 0;
      if (blend !== panel.blend) {
        const step = reducedMotion.matches ? 1 : elapsed / 280;
        panel.blend += clamp(blend - panel.blend, -step, step);
        if (Math.abs(blend - panel.blend) < .001) panel.blend = blend;
        else fading = true;
      }
      surface.draw(i, panel.vertices, smooth(panel.blend));
    });
    geometryDirty = false;
    return fading;
  }

  function paint(progress) {
    const { poster, video } = panels[index];
    if (poster.paint?.(progress)) surface?.textures[index].poster.refresh();
    if (video && !video.requestVideoFrameCallback) surface?.textures[index].film.refresh();
  }

  function clearLens() {
    pointer.lastMove = -Infinity;
    pointer.active = false;
    schedule();
  }

  function moveLens(event) {
    if (event.pointerType !== "mouse" || reducedMotion.matches || wheelPosition !== null) return;
    const bounds = stage.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const distance = Math.hypot(x - pointer.targetX, y - pointer.targetY);
    if (pointer.strength < .005) {
      pointer.x = x;
      pointer.y = y;
    }
    pointer.targetX = x;
    pointer.targetY = y;
    pointer.active = true;
    pointer.pulse = clamp(distance / 96, .16, .44);
    pointer.lastMove = performance.now();
    schedule();
  }

  function updatePointer(time, elapsed) {
    const follow = 1 - Math.exp(-elapsed / 58);
    pointer.x += (pointer.targetX - pointer.x) * follow;
    pointer.y += (pointer.targetY - pointer.y) * follow;
    const strength = pointer.active ? .024 + pointer.pulse * Math.exp(-Math.max(0, time - pointer.lastMove) / 185) : 0;
    pointer.strength += (strength - pointer.strength) * (1 - Math.exp(-elapsed / 96));
    const pan = pointer.active ? pointer.targetX * 2 / view.width - 1 : 0;
    const rise = pointer.active ? pointer.targetY * 2 / view.height - 1 : 0;
    const drift = 1 - Math.exp(-elapsed / 230);
    pointer.pan += (pan - pointer.pan) * drift;
    pointer.rise += (rise - pointer.rise) * drift;
    const moving = Math.abs(pan - pointer.pan) + Math.abs(rise - pointer.rise) > .001;
    geometryDirty ||= moving;
    return moving || Math.abs(strength - pointer.strength) > .001 || strength > .026;
  }

  function update(time) {
    frame = null;
    if (!view.width) return;
    const elapsed = lastFrame ? clamp(time - lastFrame, 1, 64) : 16;
    lastFrame = time;
    const movingPointer = updatePointer(time, elapsed);
    const input = gesture?.dragging ? gesture.position : wheelPosition;
    const goal = input ?? target;
    const moving = Math.abs(goal - position) > .00005 || Math.abs(velocity) > .0005;
    if (moving) {
      // Exact critically damped step. Keep the current velocity when a drag
      // becomes a glide or another chapter is selected mid-transition.
      const rate = input !== null ? 43 : 8.6;
      const seconds = elapsed / 1000;
      const decay = Math.exp(-rate * seconds);
      const delta = position - goal;
      const impulse = velocity + rate * delta;
      position = goal + (delta + seconds * impulse) * decay;
      velocity = (velocity - rate * seconds * impulse) * decay;
      if (reducedMotion.matches || (Math.abs(position - goal) < .00005 && Math.abs(velocity) < .0005)) {
        position = goal;
        velocity = 0;
      }
      geometryDirty = true;
    }
    const speed = reducedMotion.matches ? 0 : Math.tanh(velocity * .38);
    const bending = Math.abs(speed - bend.speed) > .0005 || bend.opening > .0005;
    if (bending) {
      bend.speed += (speed - bend.speed) * (1 - Math.exp(-elapsed / 92));
      bend.opening *= Math.exp(-elapsed / 230);
      geometryDirty = true;
    }
    const fading = render(elapsed);
    if (moving || movingPointer || bending || fading) schedule();
    else lastFrame = 0;
  }

  function sync(nextIndex) {
    index = nextIndex;
    stopWheel();
    target = position + wrap(index - position);
    if (reducedMotion.matches) {
      position = target;
      velocity = 0;
    }
    geometryDirty = true;
    schedule();
  }

  function settle(proposed) {
    const start = target;
    const travel = proposed - start;
    const shift = Math.abs(travel) < .14 ? 0 : Math.sign(travel) * Math.max(1, Math.round(Math.abs(travel)));
    const next = ((index + shift) % panels.length + panels.length) % panels.length;
    target = start + shift;
    if (next !== index) select(next);
    velocity = clamp(velocity, -6, 6);
    schedule();
  }

  function stopWheel() {
    if (wheelPosition === null) return;
    clearTimeout(wheelEnd);
    wheelPosition = null;
    stage.classList.remove("is-wheeling");
    hold(false);
  }

  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (wheelPosition !== null) {
      const position = wheelPosition;
      stopWheel();
      settle(position);
    }
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });

  stage.addEventListener("pointermove", (event) => {
    if (!gesture || gesture.id !== event.pointerId) {
      moveLens(event);
      return;
    }
    const distance = gesture.x - event.clientX;
    if (!gesture.dragging) {
      if (Math.abs(event.clientY - gesture.y) > Math.abs(distance) && Math.abs(event.clientY - gesture.y) > 8) {
        gesture = null;
        return;
      }
      if (Math.abs(distance) < 8) return;
      gesture.dragging = true;
      gesture.step = view.pitch;
      gesture.start = position;
      clearLens();
      hold(true);
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }

    const travel = distance / gesture.step;
    gesture.position = gesture.start + travel;
    schedule();
  });

  function finish(event, cancelled = false) {
    if (!gesture || gesture.id !== event.pointerId) return;
    const released = gesture;
    gesture = null;
    if (!released.dragging) return;
    hold(false);
    suppressClick = true;
    stage.classList.remove("is-dragging");
    const travel = (released.x - event.clientX) / released.step;
    settle(cancelled ? target : released.start + travel);
  }

  stage.addEventListener("pointerup", finish);
  stage.addEventListener("pointercancel", (event) => finish(event, true));
  stage.addEventListener("lostpointercapture", (event) => {
    if (event.target === stage) finish(event, true);
  });
  stage.addEventListener("pointerleave", () => {
    if (!gesture?.dragging) gesture = null;
    clearLens();
  });
  stage.addEventListener("click", (event) => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  stage.addEventListener("wheel", (event) => {
    if (event.ctrlKey || gesture?.dragging) return;
    const horizontal = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!horizontal) return;
    const amount = event.deltaX || event.deltaY;
    if (!amount) return;
    event.preventDefault();
    const pixels = amount * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1);
    if (wheelPosition === null) {
      clearLens();
      hold(true);
      stage.classList.add("is-wheeling");
    }
    wheelPosition = (wheelPosition ?? position) + pixels / (view.pitch * .75);
    schedule();
    clearTimeout(wheelEnd);
    wheelEnd = setTimeout(() => {
      const position = wheelPosition;
      stopWheel();
      settle(position);
    }, 160);
  }, { passive: false });

  new ResizeObserver(measure).observe(track);
  measure();
  reducedMotion.addEventListener("change", () => {
    clearLens();
    if (reducedMotion.matches) {
      position = target;
      velocity = bend.speed = bend.opening = 0;
      pointer.pan = pointer.rise = pointer.strength = 0;
    }
    measure();
  });
  return { sync, clearLens, paint };
}
