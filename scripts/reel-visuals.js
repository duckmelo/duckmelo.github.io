import { profile } from "../content/portfolio.js?v=film";

const width = 1280;
const height = 720;
const font = '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", Arial, sans-serif';
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const palette = {
  market: ["#ff873e", "#a6360a"],
  arena: ["#86caff", "#123aa9"],
  fashion: ["#ffbce0", "#8d306d"],
  city: ["#ffc965", "#8d1612"],
};

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function ease(value) {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
}

function surface(w = width, h = height) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function backdrop(tint) {
  const canvas = surface();
  const ctx = canvas.getContext("2d");
  const base = ctx.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, "#101113");
  base.addColorStop(1, "#261a1d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);
  const glow = ctx.createRadialGradient(1030, 350, 0, 1030, 350, 765);
  glow.addColorStop(0, tint);
  glow.addColorStop(1, tint + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  return canvas;
}

function careerBackdrop(entry, tint) {
  const canvas = backdrop(tint);
  const ctx = canvas.getContext("2d");
  const outline = ctx.createLinearGradient(120, 0, 1100, 0);
  outline.addColorStop(0, "#ffffff00");
  outline.addColorStop(1, "#ffffff38");
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.font = "900 600px Arial, sans-serif";
  ctx.textAlign = "right";
  ctx.letterSpacing = "-48px";
  ctx.strokeText(entry.period.slice(0, 4), 1250, 562);
  return canvas;
}

async function modelImage(artwork) {
  const image = new Image();
  image.src = "assets/career-" + artwork + ".webp";
  await image.decode();
  const canvas = surface(680, 680);
  const ctx = canvas.getContext("2d");
  ctx.shadowOffsetY = 32;
  ctx.shadowBlur = 32;
  ctx.shadowColor = "#08050975";
  ctx.drawImage(image, 80, 80, 520, 520);
  return canvas;
}

let career;
function careerLayers() {
  if (career) return career;
  const jobs = profile.experience.filter(entry => entry.artwork).map(entry => {
    const [accent, tint] = palette[entry.artwork] ?? palette.market;
    return {
      entry, accent, company: entry.org.split(" · ")[0],
      background: careerBackdrop(entry, tint),
    };
  });
  const ready = Promise.allSettled(jobs.map(async job => {
    job.model = await modelImage(job.entry.artwork);
  }));
  career = { jobs, ready };
  return career;
}

function drawJob(ctx, job, phase, opacity, captionOpacity) {
  ctx.globalAlpha = opacity;
  ctx.drawImage(job.background, 0, 0);
  if (job.model) {
    const offset = reducedMotion.matches ? 0 : phase - .5;
    const scale = .95 + offset * .1;
    ctx.save();
    ctx.translate(936 - offset * 32, 326 - offset * 40);
    ctx.rotate(offset * .24);
    ctx.scale(scale, scale);
    ctx.drawImage(job.model, -340, -340);
    ctx.restore();
  }

  ctx.globalAlpha = captionOpacity;
  const y = reducedMotion.matches ? 0 : 32 * (1 - ease(phase * 4));
  ctx.fillStyle = job.accent;
  ctx.fillRect(108, 199 + y, 50, 4);
  ctx.font = "600 32px Consolas, " + font;
  ctx.fillText(job.entry.period, 176, 212 + y);
  ctx.fillStyle = "#fafaf4";
  ctx.font = "800 124px " + font;
  ctx.fillText(job.company, 101, 363 + y, 550);
  ctx.font = "600 37px " + font;
  ctx.fillText(job.entry.project ?? job.entry.role, 108, 453 + y, 555);
}

function drawCareer(ctx, jobs, progress) {
  const cursor = progress * jobs.length;
  const index = Math.min(jobs.length - 1, Math.floor(cursor));
  const phase = cursor - index;
  const blend = index < jobs.length - 1 && !reducedMotion.matches ? ease((phase - .82) / .18) : 0;
  drawJob(ctx, jobs[index], phase, 1, clamp(1 - 2 * blend));
  if (blend > 0) drawJob(ctx, jobs[index + 1], phase - 1, blend, clamp(2 * blend - 1));

  ctx.globalAlpha = 1;
  ctx.font = "500 24px " + font;
  const stride = 1082 / jobs.length;
  jobs.forEach((job, i) => {
    const x = 108 + stride * i;
    const fraction = clamp(cursor - i);
    ctx.fillStyle = i === index ? "#fff" : "#fffc";
    ctx.fillText(job.company, x, 622);
    ctx.fillStyle = "#fff3";
    ctx.fillRect(x, 641, stride - 18, 3);
    ctx.fillStyle = "#fff";
    ctx.fillRect(x, 641, (stride - 18) * fraction, 3);
  });
}

function lightField() {
  const canvas = surface();
  const ctx = canvas.getContext("2d");
  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = 1.3;
  for (let i = 0; i <= 144; i++) {
    const t = i / 144;
    ctx.strokeStyle = `hsla(${12 + 36 * t}, 90%, ${48 + 28 * t}%, ${.14 + .48 * t})`;
    ctx.beginPath();
    ctx.ellipse(1080, 352, 104 + t * 424, 488 - t * 184, -2.6 * t, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "destination-in";
  const mask = ctx.createLinearGradient(230, 0, 1040, 0);
  mask.addColorStop(0, "transparent");
  mask.addColorStop(1, "#000");
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, width, height);
  return canvas;
}

let strengths;
function strengthPainter(scene) {
  strengths ??= { base: backdrop("#56241e"), ring: lightField() };
  const items = (scene.evidence ?? []).map(entry => {
    if (typeof entry !== "string") return entry;
    const [title, ...rest] = entry.split(" · ");
    return { title, text: rest.join(" · ") };
  });
  return (ctx, progress) => {
    const t = reducedMotion.matches ? 1 : progress;
    ctx.drawImage(strengths.base, 0, 0);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(t * .07);
    ctx.scale(1.05 + t * .16, 1.05 + t * .16);
    ctx.drawImage(strengths.ring, -width / 2, -height / 2);
    ctx.restore();
    items.forEach((item, index) => {
      const x = 96 + 25 * ease(t * 3 - index / items.length);
      const y = 90 + (index + .5) * 540 / items.length;
      ctx.fillStyle = "#fffb";
      ctx.font = "24px Consolas, monospace";
      ctx.fillText(String(index + 1).padStart(2, "0"), x, y);
      ctx.fillStyle = "#fafaf4";
      ctx.font = "700 56px " + font;
      ctx.fillText(item.title, x + 70, y, 620);
      ctx.fillStyle = "#fffd";
      ctx.font = "32px " + font;
      if (item.text) ctx.fillText(item.text, x + 70, y + 56, 650);
    });
  };
}

export function createReelVisual(scene) {
  const canvas = surface();
  canvas.className = "shot-art";
  canvas.dataset.visual = scene.visual;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", scene.subtitle ?? scene.label);
  const ctx = canvas.getContext("2d", { alpha: false });
  const layers = scene.visual === "career" ? careerLayers() : null;
  const paint = layers ? (context, t) => drawCareer(context, layers.jobs, t) : strengthPainter(scene);
  let progress;
  canvas.paint = value => {
    const next = clamp(value);
    if (progress === next) return false;
    progress = next;
    paint(ctx, progress);
    return true;
  };
  canvas.paint(0);
  if (layers) {
    canvas.dataset.jobs = layers.jobs.length;
    layers.ready.then(() => {
      paint(ctx, progress);
      canvas.dispatchEvent(new CustomEvent("artready", { bubbles: true }));
    });
  }
  return canvas;
}
