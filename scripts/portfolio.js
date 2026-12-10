import { profile, categories, featured, works } from "../content/portfolio.js";
import { initShowreel } from "./showreel.js";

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

function renderReel() {
  const root = document.getElementById("showreel");
  const stage = document.getElementById("reel-chapters");
  const controls = document.getElementById("reel-dots");
  const selections = featured.map((id) => worksById.get(id)).filter(Boolean);
  if (!root || !stage || !controls || !selections.length) {
    if (root) root.hidden = true;
    return;
  }

  root.style.setProperty("--count", selections.length);
  const chapters = [];
  const buttons = [];

  selections.forEach((work, index) => {
    const chapter = element("article", "reel-chapter");
    const titleId = "reel-title-" + index;
    chapter.id = "reel-chapter-" + index;
    chapter.dataset.index = String(index);
    chapter.setAttribute("aria-labelledby", titleId);
    chapter.inert = index !== 0;
    if (index === 0) chapter.classList.add("is-active");
    chapter.setAttribute("aria-hidden", String(index !== 0));
    if (/^#[0-9a-f]{6}$/i.test(work.tone ?? "")) {
      chapter.style.setProperty("--tone", work.tone);
    }

    const flare = element("div", "reel-flare");
    const image = work.hero ?? work.cover;
    const medium = image ?? { src: "assets/ywm-sculpture.webp", alt: "" };
    const visual = element("div", image ? "reel-visual" : "reel-visual is-artifact");
    visual.append(imageFor(medium, "reel-media", "eager"));
    chapter.append(flare);
    if (image) {
      const backdrop = imageFor({ ...image, alt: "" }, "reel-backdrop", "eager");
      backdrop.setAttribute("aria-hidden", "true");
      chapter.append(backdrop);
    }
    chapter.append(visual);

    const copy = element("div", "reel-copy layout");
    const title = element("h2", "reel-title", work.title);
    title.id = titleId;
    const link = linkTo("#" + work.id, "button reel-link", "查看作品 ↘");
    const categoryLabel = categories.find(({ id }) => id === work.category)?.label;
    copy.append(
      element("p", "reel-kicker", [categoryLabel, work.status].filter(Boolean).join(" / ")),
      title,
      element("p", "reel-subtitle", work.tagline ?? work.subtitle),
      element("p", "reel-summary", work.summary),
      link,
    );
    chapter.append(copy);
    chapters.push(chapter);

    const button = element("button", "reel-dot", work.title);
    button.type = "button";
    button.setAttribute("aria-controls", chapter.id);
    button.setAttribute("aria-pressed", String(index === 0));
    buttons.push(button);
  });

  stage.replaceChildren(...chapters);
  controls.replaceChildren(...buttons);
  initShowreel(root);
}

function initPremiere() {
  const premiere = document.getElementById("premiere");
  if (!premiere) return;
  const motion = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  let nextFrame = 0;
  let x = 0;
  let y = 0;

  function applyDrift() {
    nextFrame = 0;
    premiere.style.setProperty("--hero-x", x.toFixed(3));
    premiere.style.setProperty("--hero-y", y.toFixed(3));
  }

  function queueDrift() {
    if (!nextFrame) nextFrame = requestAnimationFrame(applyDrift);
  }

  function reset() {
    x = 0;
    y = 0;
    queueDrift();
  }

  premiere.addEventListener("pointermove", (event) => {
    if (!motion.matches || event.pointerType === "touch") return;
    const bounds = premiere.getBoundingClientRect();
    x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    queueDrift();
  }, { passive: true });
  premiere.addEventListener("pointerleave", reset);
  motion.addEventListener("change", reset);
}

function createWork(work) {
  const item = element("article", "work-item");
  const details = element("details", "work-details");
  details.id = work.id;

  const summary = element("summary", "work-summary");
  const heading = element("span", "work-heading");
  heading.append(element("strong", "", work.title), element("span", "", work.subtitle));
  const expand = element("span", "work-expand", "+");
  expand.setAttribute("aria-hidden", "true");
  const thumbnail = work.cover ? imageFor(work.cover, "work-thumb") : element("span", "work-fallback");
  summary.append(thumbnail, heading, element("span", "work-status", work.status), expand);

  const body = element("div", "work-body");
  const description = element("div", "work-description");
  description.append(element("p", "", work.summary));
  if (work.detail?.lead) description.append(element("p", "", work.detail.lead));
  if (work.detail?.sections?.length) {
    const sections = element("div", "work-sections");
    for (const content of work.detail.sections) {
      const section = element("section");
      section.append(element("h3", "", content.title), element("p", "", content.text));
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
  return { item, details, category: work.category };
}

function renderWorks() {
  const list = document.getElementById("works-list");
  const filter = document.getElementById("works-filter");
  const archive = document.getElementById("work-index");
  const indexLabel = archive?.querySelector("summary span");
  if (!list || !filter) return null;
  if (archive) {
    archive.open = false;
    archive.addEventListener("toggle", () => {
      if (indexLabel) indexLabel.textContent = archive.open ? "收起作品目录" : "打开作品目录";
    });
  }

  const entries = new Map(works.map((work) => [work.id, createWork(work)]));
  list.replaceChildren(...Array.from(entries.values(), (entry) => entry.item));
  const populatedCategories = new Set(works.map((work) => work.category));
  const options = [{ id: "all", label: "全部" }, ...categories.filter(({ id }) => populatedCategories.has(id))];
  const buttons = options.map((option) => {
    const button = element("button", "filter-button", option.label);
    button.type = "button";
    button.setAttribute("aria-controls", list.id);
    button.addEventListener("click", () => select(option.id));
    return button;
  });

  function select(category) {
    for (const entry of entries.values()) {
      entry.item.hidden = category !== "all" && entry.category !== category;
    }
    buttons.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(options[index].id === category));
    });
  }

  function revealHash(hash, focusSummary = false) {
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      return;
    }
    const entry = entries.get(id === "moyu-gallery" ? "project-moyu" : id);
    if (archive && (entry || id === "works")) archive.open = true;
    if (!entry) return;
    if (entry.item.hidden) select("all");
    entry.details.open = true;
    const target = document.getElementById(id) ?? entry.details;
    requestAnimationFrame(() => {
      if (focusSummary) entry.details.querySelector("summary").focus({ preventScroll: true });
      target.scrollIntoView();
    });
  }

  filter.replaceChildren(...buttons);
  select("all");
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
  return select;
}

function renderVideo(selectWorks) {
  const feature = document.getElementById("video-feature");
  const video = works.find((work) => work.category === "video" || work.category === "aigc");
  if (!feature || !video) return;

  const play = video.actions.find(({ href }) => webProtocols.has(parseUrl(href)?.protocol));
  const media = play
    ? linkTo(play.href, "video-image")
    : element("div", "video-image");
  if (play) media.setAttribute("aria-label", `观看《${video.title}》`);
  media.append(imageFor(video.hero ?? video.cover));

  const copy = element("div", "video-copy");
  copy.append(
    element("h3", "", video.title),
    element("p", "", video.summary),
  );
  const actions = element("div", "work-actions");
  actions.append(actionLinks(video.actions));
  if (selectWorks) {
    const more = linkTo("#works", "", "视频作品");
    if (more) {
      more.addEventListener("click", () => selectWorks(video.category));
      actions.append(more);
    }
  }
  copy.append(actions);
  feature.replaceChildren(media, copy);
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
renderReel();
initPremiere();
renderVideo(renderWorks());
