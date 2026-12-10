import { profile, categories, reel, works } from "../content/portfolio.js?v=reel-20261210";
import { initShowreel } from "./showreel.js?v=reel-20261210";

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

function syncReelClips(root, clips) {
  if (!clips.length) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function sync() {
    for (const { chapter, video } of clips) {
      const active = chapter.classList.contains("is-active");
      const playing = active && root.dataset.playing === "true" && !motion.matches;
      if (playing) {
        if (video.paused && !video.ended) video.play().catch(() => {});
      } else {
        video.pause();
      }
      if (!active) {
        video.classList.remove("is-playing");
        if (video.currentTime > 0) video.currentTime = 0;
      }
    }
  }

  const observer = new MutationObserver(sync);
  observer.observe(root, { attributes: true, attributeFilter: ["data-playing"] });
  for (const { chapter } of clips) {
    observer.observe(chapter, { attributes: true, attributeFilter: ["class"] });
  }
  motion.addEventListener("change", sync);
  sync();
}

function renderReel() {
  const root = document.getElementById("showreel");
  const stage = document.getElementById("reel-chapters");
  const controls = document.getElementById("reel-dots");
  if (!root || !stage || !controls || !reel.length) return;

  const chapters = [];
  const buttons = [];
  const clips = [];

  reel.forEach((scene, index) => {
    const work = worksById.get(scene.workId);
    const image = scene.image ?? work?.hero ?? work?.cover;
    const chapter = element("article", image ? "reel-chapter" : "reel-chapter reel-career");
    const titleId = "reel-title-" + index;
    chapter.id = "reel-chapter-" + index;
    chapter.dataset.seconds = String(scene.seconds ?? 4);
    chapter.setAttribute("aria-labelledby", titleId);
    chapter.inert = index !== 0;
    chapter.classList.toggle("is-active", index === 0);
    chapter.setAttribute("aria-hidden", String(index !== 0));
    const tone = scene.tone ?? work?.tone;
    if (/^#[0-9a-f]{6}$/i.test(tone ?? "")) chapter.style.setProperty("--tone", tone);

    if (image) {
      const backdrop = imageFor({ ...image, alt: "" }, "reel-backdrop", "eager");
      backdrop.setAttribute("aria-hidden", "true");
      const photo = element("div", "reel-photo");
      const still = imageFor(image, "reel-image", "eager");
      if (index === 0) still.fetchPriority = "high";
      photo.append(still);
      const clipUrl = parseUrl(scene.clip);
      if (clipUrl && webProtocols.has(clipUrl.protocol)) {
        const video = element("video", "reel-clip");
        video.src = clipUrl.href;
        video.muted = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.tabIndex = -1;
        video.setAttribute("aria-hidden", "true");
        video.addEventListener("playing", () => video.classList.add("is-playing"));
        photo.append(video);
        clips.push({ chapter, video });
      }
      chapter.append(backdrop, photo);
    }
    if (scene.evidence?.length) {
      const evidence = element("ul", "reel-evidence");
      evidence.append(...scene.evidence.map((line) => element("li", "", line)));
      chapter.append(evidence);
    }

    const copy = element("div", "reel-copy");
    const title = element("h2", "reel-title", scene.title);
    title.id = titleId;
    copy.append(
      element("p", "reel-kicker", scene.label),
      title,
      element("p", "reel-subtitle", scene.subtitle),
      element("p", "reel-description", scene.text),
    );
    const href = scene.href ?? (work ? "#" + work.id : null);
    const link = linkTo(href, "reel-link", work ? "查看案例 ↘" : "查看经历 ↘");
    if (link) copy.append(link);
    chapter.append(copy);
    chapters.push(chapter);

    const button = element("button", "reel-dot", scene.label);
    button.type = "button";
    button.setAttribute("aria-controls", chapter.id);
    button.setAttribute("aria-pressed", String(index === 0));
    buttons.push(button);
  });

  stage.replaceChildren(...chapters);
  controls.replaceChildren(...buttons);
  initShowreel(root);
  syncReelClips(root, clips);
}

function renderStrengths() {
  const container = document.getElementById("strengths-list");
  if (!container || !profile.strengths) return;
  const strengths = profile.strengths.map((strength) => {
    const card = linkTo(strength.href, "strength") ?? element("article", "strength");
    card.append(element("h3", "", strength.title), element("p", "", strength.text));
    return card;
  });
  container.replaceChildren(...strengths);
}

function createWork(work, lead) {
  const item = element("article", lead ? "work-item work-lead" : "work-item");
  const details = element("details", "work-details");
  details.id = work.id;

  const summary = element("summary", "work-summary");
  const heading = element("span", "work-heading");
  heading.append(
    element("strong", "", work.title),
    element("span", "work-subtitle", work.subtitle),
    element("span", "work-description-summary", work.summary),
  );
  const expand = element("span", "work-expand", "+");
  expand.setAttribute("aria-hidden", "true");
  const thumbnail = work.cover ? imageFor(work.cover, "work-thumb") : element("span", "work-fallback");
  const aside = element("span", "work-aside");
  aside.append(element("span", "work-status", work.status), expand);
  summary.append(thumbnail, heading, aside);

  const body = element("div", "work-body");
  const description = element("div", "work-description");
  if (work.detail?.lead) description.append(element("p", "", work.detail.lead));
  if (work.detail?.sections?.length) {
    const sections = element("div", "work-sections");
    for (const content of work.detail.sections) {
      const section = element("section");
      section.append(element("h4", "", content.title), element("p", "", content.text));
      sections.append(section);
    }
    description.append(sections);
  }
  const actions = element("div", "work-actions");
  actions.append(actionLinks(work.actions));
  if (actions.childElementCount) description.append(actions);
  body.append(description);

  if (work.detail?.gallery?.length) {
    const gallery = element("div", "work-gallery");
    if (work.id === "project-moyu") gallery.id = "moyu-gallery";
    for (const media of work.detail.gallery) {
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
    body.append(gallery);
  }

  details.append(summary, body);
  item.append(details);
  return { item, details };
}

function renderWorks() {
  const list = document.getElementById("works-list");
  const navigation = document.getElementById("category-nav");
  if (!list || !navigation) return;
  const entries = new Map();

  const sections = [];
  const links = [];
  for (const category of categories) {
    const matching = works.filter((work) => work.category === category.id);
    if (!matching.length) continue;
    const section = element("section", "case-category");
    section.id = category.id === "video" ? "aigc" : "work-" + category.id;
    const heading = element("h3", "", category.label);
    heading.id = section.id + "-title";
    section.setAttribute("aria-labelledby", heading.id);
    const copy = element("div", "category-copy");
    copy.append(heading);
    if (category.description) copy.append(element("p", "", category.description));
    const group = element("div", "category-list");
    matching.forEach((work, index) => {
      const entry = createWork(work, index === 0);
      group.append(entry.item);
      entries.set(work.id, entry.details);
    });
    section.append(copy, group);
    sections.push(section);
    const link = linkTo("#" + section.id, "", category.label);
    if (link) links.push(link);
  }
  list.replaceChildren(...sections);
  navigation.replaceChildren(...links);

  function revealHash(hash, focusSummary = false) {
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const details = entries.get(id === "moyu-gallery" ? "project-moyu" : id);
    if (!details) return;
    details.open = true;
    const target = document.getElementById(id) ?? details;
    requestAnimationFrame(() => {
      if (focusSummary) details.querySelector("summary").focus({ preventScroll: true });
      target.scrollIntoView();
    });
  }

  window.addEventListener("hashchange", () => revealHash(location.hash));
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    const focusSummary = link.classList.contains("reel-link") && event.detail === 0;
    if (focusSummary || link.hash === location.hash) revealHash(link.hash, focusSummary);
  });
  revealHash(location.hash);
}

function renderProfile() {
  const role = document.getElementById("profile-role");
  const intro = document.getElementById("profile-intro");
  const bio = document.getElementById("bio");
  const experience = document.getElementById("experience");
  const footer = document.getElementById("footer-links");
  if (role && profile.role) role.textContent = profile.role;
  if (intro && profile.intro) intro.textContent = profile.intro;
  bio?.replaceChildren(...profile.about.map((paragraph) => element("p", "", paragraph)));

  if (experience) {
    const items = profile.experience.map((entry) => {
      const item = element("li", "timeline-item");
      item.append(
        element("span", "", entry.period),
        element("h3", "", `${entry.org} · ${entry.role}`),
        element("p", "", entry.text),
      );
      return item;
    });
    experience.replaceChildren(...items);
  }

  if (footer) {
    const contacts = [
      { label: profile.email, href: `mailto:${profile.email}` },
      profile.bilibili,
      profile.github,
    ];
    footer.replaceChildren(actionLinks(contacts, "contact-link"));
  }
}

renderProfile();
renderStrengths();
renderWorks();
renderReel();
