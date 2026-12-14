import { profile, modules, reel, works } from "../content/portfolio.js?v=film";
import { initShowreel } from "./showreel.js?v=ribbon";
import { initModuleNavigation } from "./module-nav.js?v=inline";
import { createReelVisual } from "./reel-visuals.js?v=ribbon";
import { initGalleryTrack } from "./gallery-track.js?v=ribbon";
import { initGalleryDetail } from "./gallery-detail.js?v=ribbon";

const worksById = new Map(works.map((work) => [work.id, work]));
const webProtocols = new Set(["http:", "https:"]);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function parseUrl(value) {
  if (!value) return null;
  try {
    return new URL(value, document.baseURI);
  } catch {
    return null;
  }
}

function linkTo(href, className, label) {
  const url = parseUrl(href);
  if (!url || (!webProtocols.has(url.protocol) && url.protocol !== "mailto:")) return null;
  const link = element("a", className, label);
  link.href = href;
  if (webProtocols.has(url.protocol) && url.origin !== location.origin) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function imageFor(media, className, loading = "lazy") {
  const image = element("img", className);
  const url = parseUrl(media.src);
  image.alt = media.alt;
  image.loading = loading;
  image.decoding = "async";
  if (media.position) image.style.objectPosition = media.position;
  if (url && webProtocols.has(url.protocol)) image.src = media.src;
  return image;
}

function actionLinks(actions, className) {
  const links = document.createDocumentFragment();
  for (const action of actions) {
    const link = linkTo(action.href, className, action.label);
    if (link) links.append(link);
  }
  return links;
}

const panelIds = { aigc: "aigc", experience: "about", strengths: "strengths" };

function panelId(id) {
  return panelIds[id] ?? "module-" + id;
}

function workVideo(work, preview = false) {
  const video = element("video", preview ? "reel-video" : "work-video");
  video.playsInline = true;
  video.controls = !preview;
  video.defaultMuted = preview;
  video.muted = preview;
  video.preload = "none";
  video.setAttribute("aria-label", work.video.label);
  if (work.cover) video.poster = work.cover.src;
  if (preview) video.dataset.src = work.video.src;
  else video.src = work.video.src;
  return video;
}

function galleryMedia(scene, work, preview = false) {
  const media = element("div", "gallery-media");
  const artwork = scene.image ?? work?.cover;
  if (work?.video) {
    if (preview && artwork) media.append(imageFor(artwork, "gallery-photo", "eager"));
    media.append(workVideo(work, preview));
    return media;
  }
  media.append(artwork ? imageFor(artwork, "gallery-photo", "eager") : createReelVisual(scene));
  return media;
}

function openScene(dialog, scene, work, sourceMedia, opener, progress) {
  const detail = element("div", "gallery-detail");
  const heading = element("div", "gallery-detail-heading");
  const title = element("h2", "", work?.title ?? scene.label);
  title.id = "gallery-dialog-title";
  heading.append(element("p", "gallery-category", scene.label), title, element("p", "", scene.subtitle));
  const media = galleryMedia(scene, work);
  const art = media.querySelector(".shot-art");
  if (art) {
    const jobs = Number(art.dataset.jobs);
    const currentJob = Math.min(jobs - 1, Math.floor(progress * jobs));
    art.paint(jobs ? (currentJob + .5) / jobs : progress);
  }
  const body = work ? workContent(work) : scene.moduleId === "experience" ? experienceContent(false) : strengthsContent();
  detail.append(heading, media, body);
  dialog.open({ media, detail, sourceMedia, opener });
}

function renderReel() {
  const root = document.getElementById("showreel");
  const stage = root?.querySelector(".gallery-stage");
  const rail = document.getElementById("reel-chapters");
  const caption = document.getElementById("reel-caption");
  if (!stage || !rail || !caption || !reel.length) return;
  const dialog = initGalleryDetail(document.getElementById("gallery-dialog"));

  let activeIndex = -1;
  let progress = 0;
  const captions = [];
  const buttons = [];
  const chapters = reel.map((scene, index) => {
    const work = worksById.get(scene.workId);
    const chapter = element("article", "reel-chapter");
    chapter.dataset.seconds = String(scene.seconds ?? 4);
    chapter.dataset.visual = scene.visual;
    chapter.dataset.posterSeconds = String(scene.posterSeconds ?? 0);
    const media = galleryMedia(scene, work, true);
    media.setAttribute("aria-hidden", "true");
    const tile = element("button", "gallery-tile");
    tile.type = "button";
    tile.setAttribute("aria-label", "切换到" + scene.subtitle);
    const neighbor = element("span", "gallery-tile-name", work?.title ?? scene.label);
    neighbor.setAttribute("aria-hidden", "true");
    const mark = element("span", "gallery-open-mark", "↗");
    mark.setAttribute("aria-hidden", "true");
    tile.append(neighbor, mark);
    chapter.append(media, tile);

    const summary = element("article", "gallery-summary");
    summary.inert = true;
    summary.dataset.visual = scene.visual;
    const identity = element("div", "gallery-identity");
    const category = element("p", "gallery-category", scene.label);
    const title = element("h2", "gallery-project-name", work?.title ?? scene.subtitle);
    if (work && scene.subtitle.startsWith(`${work.title} · `)) {
      category.append(element("span", "gallery-genre", scene.subtitle.slice(work.title.length + 3)));
    }
    identity.append(category, title);
    const story = element("div", "gallery-story");
    story.append(element("h3", "", scene.title), element("p", "", scene.text));
    const target = work?.id ?? panelId(scene.moduleId);
    const more = linkTo("#" + target, "gallery-more", "查看详情 ↓");
    tile.addEventListener("click", (event) => {
      if (index !== activeIndex) {
        player.select(index);
        return;
      }
      player.pause();
      track.clearLens();
      openScene(dialog, scene, work, media, event.currentTarget, progress);
    });
    summary.append(identity, story, more);
    captions.push(summary);
    buttons.push(tile);
    return chapter;
  });
  rail.replaceChildren(...chapters);
  caption.replaceChildren(...captions);
  const track = initGalleryTrack(stage, {
    select: (index) => player.select(index),
    hold: (value) => player.hold(value),
  });
  const player = initShowreel(root, {
    onScene(state) {
      const { index } = state;
      if (index !== activeIndex) {
        if (activeIndex >= 0) {
          captions[activeIndex].inert = true;
          buttons[activeIndex].removeAttribute("aria-haspopup");
          buttons[activeIndex].setAttribute("aria-label", "切换到" + reel[activeIndex].subtitle);
        }
        buttons[index].setAttribute("aria-haspopup", "dialog");
        buttons[index].setAttribute("aria-label", reel[index].subtitle);
        captions[index].inert = false;
        track.sync(index);
        activeIndex = index;
        const tone = reel[index].tone ?? worksById.get(reel[index].workId)?.tone;
        if (/^#[0-9a-f]{6}$/i.test(tone ?? "")) stage.style.setProperty("--gallery-tone", tone);
      }
      progress = state.shotProgress;
      track.paint(progress);
    },
  });
  stage.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const index = activeIndex + (event.key === "ArrowRight" ? 1 : -1);
    if (!buttons[index]) return;
    player.select(index);
    buttons[index].focus({ preventScroll: true });
  });
}

function createWork(work) {
  const item = element("article", "work-item feature");
  item.id = work.id;
  const title = element("h4", "", work.title);
  title.id = work.id + "-title";
  item.setAttribute("aria-labelledby", title.id);
  const heading = element("div", "feature-info");
  heading.append(
    element("p", "work-status", work.status),
    title,
    element("p", "feature-subtitle", work.video || work.category === "tool" ? (work.tagline ?? work.subtitle) : work.subtitle),
    element("p", "feature-summary", work.summary),
  );
  item.append(heading);

  const gallery = work.detail?.gallery ?? [];
  if (work.video) {
    const video = workVideo(work);
    if (work.video.autoplay) video.dataset.autoplay = "true";
    item.append(video);
  } else if (work.cover || gallery.length) {
    const pictures = [...gallery];
    if (work.cover && !pictures.some(image => image.src === work.cover.src)) {
      pictures.unshift(work.cover);
    }
    if (pictures.length === 1) item.classList.add("compact");
    item.append(workGallery(pictures));
  } else {
    item.classList.add("text-only");
  }

  item.append(workDescription(work));
  if (work.video && gallery.length) item.append(workGallery(gallery));
  if (work.id === "project-moyu" && gallery.length) item.querySelector(".work-gallery").id = "moyu-gallery";
  return item;
}

function workDescription(work, heading = "h5") {
  const description = element("div", "work-description");
  if (work.detail?.lead) description.append(element("p", "", work.detail.lead));
  if (work.detail?.sections?.length) {
    const sections = element("div", "work-sections");
    for (const content of work.detail.sections) {
      const section = element("section");
      section.append(element(heading, "", content.title), element("p", "", content.text));
      sections.append(section);
    }
    description.append(sections);
  }
  if (work.actions?.length) {
    const actions = element("div", "work-actions");
    actions.append(actionLinks(work.actions));
    description.append(actions);
  }
  return description;
}

function workGallery(pictures) {
  const gallery = element("div", "work-gallery");
  for (const media of pictures) {
    const figure = element("figure");
    const image = imageFor(media);
    const link = linkTo(media.src);
    if (link) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(image);
      figure.append(link);
    } else {
      figure.append(image);
    }
    if (media.caption) figure.append(element("figcaption", "", media.caption));
    gallery.append(figure);
  }
  return gallery;
}

function workContent(work) {
  const body = element("div", "work-body");
  body.append(workDescription(work, "h3"));
  if (work.detail?.gallery?.length) body.append(workGallery(work.detail.gallery));
  return body;
}

function experienceContent(illustrated = true) {
  const content = element("div", "experience-content");
  const bio = element("div", "about-bio");
  for (const paragraph of profile.about) bio.append(element("p", "", paragraph));
  const timeline = element("ol", "timeline");
  timeline.setAttribute("aria-label", "职业与教育时间线");
  for (const entry of profile.experience) {
    const item = element("li", "timeline-item");
    item.append(element("span", "", entry.period));
    if (illustrated) {
      item.append(element("h4", "", entry.org), element("strong", "", entry.role));
    } else {
      item.append(element("h4", "", entry.org + " · " + entry.role));
    }
    if (entry.text) item.append(element("p", "", entry.text));
    if (illustrated && entry.artwork) {
      item.dataset.artwork = entry.artwork;
      item.append(imageFor({ src: "assets/career-" + entry.artwork + ".webp", alt: "" }));
    }
    timeline.append(item);
  }
  content.append(bio, timeline);
  return content;
}

function strengthsContent() {
  const content = element("div", "strengths-list");
  for (const strength of profile.strengths) {
    const card = linkTo(strength.href, "strength") ?? element("article", "strength");
    card.append(element("h4", "", strength.title), element("p", "", strength.text));
    content.append(card);
  }
  return content;
}

function renderModules() {
  const root = document.getElementById("modules");
  const navigation = document.getElementById("module-nav");
  const panels = document.getElementById("module-panels");
  if (!root || !navigation || !panels) return;

  for (const module of modules) {
    const panel = element("section", "module-panel");
    panel.id = panelId(module.id);
    navigation.append(linkTo("#" + panel.id, "", module.navLabel ?? module.label));
    const heading = element("div", "panel-heading");
    const title = element("h3", "", module.label);
    title.id = panel.id + "-title";
    panel.setAttribute("aria-labelledby", title.id);
    heading.append(title, element("p", "", module.description));
    panel.append(heading);

    if (module.category) {
      const list = element("div", "category-list");
      const matches = works.filter((work) => work.category === module.category);
      matches.forEach(work => list.append(createWork(work)));
      panel.append(list);
    } else if (module.id === "experience") {
      panel.append(experienceContent());
    } else if (module.id === "strengths") {
      panel.append(strengthsContent());
    }

    panels.append(panel);
  }
  initModuleNavigation(root, navigation);
}

function connectProjectVideos() {
  const videos = document.querySelectorAll("#modules .work-video");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  for (const video of videos) {
    let timer;
    let started = false;
    video.addEventListener("play", () => {
      started = true;
      for (const other of videos) {
        if (other !== video) other.pause();
      }
    });
    const visibility = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      if (!video.dataset.autoplay || entry.intersectionRatio < .55 || reducedMotion.matches || started) return;
      timer = setTimeout(() => {
        if (started || document.hidden || !video.paused || reducedMotion.matches) return;
        video.muted = true;
        video.play().catch(() => {});
      }, 950);
    }, { threshold: [0, .55] });
    visibility.observe(video);
  }
}

function renderProfile() {
  const role = document.getElementById("profile-role");
  if (role && profile.role) role.textContent = profile.role;
  const footer = document.getElementById("footer-links");
  if (footer) {
    footer.replaceChildren(actionLinks([
      { label: profile.email, href: "mailto:" + profile.email },
      profile.bilibili,
      profile.github,
    ], "contact-link"));
  }
}

renderProfile();
renderReel();
renderModules();
connectProjectVideos();
