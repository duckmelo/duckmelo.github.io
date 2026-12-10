import { profile, categories, featured, works } from "../content/portfolio.js";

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

function renderHero() {
  const stage = document.getElementById("hero-stage");
  const tabs = document.getElementById("hero-tabs");
  const selections = featured.map((id) => worksById.get(id)).filter(Boolean);
  if (!stage || !tabs || !selections.length) return;

  const buttons = selections.map((work) => {
    const button = element("button", "stage-tab");
    button.type = "button";
    button.setAttribute("aria-controls", stage.id);
    button.append(element("strong", "", work.title));
    button.addEventListener("click", () => select(work));
    return button;
  });

  function select(work) {
    const copy = element("div", "stage-copy");
    const link = linkTo(`#${work.id}`, "stage-link", "查看案例");
    copy.append(
      element("p", "stage-meta", work.status),
      element("h2", "stage-title", work.title),
      element("p", "stage-summary", work.summary),
    );
    if (link) copy.append(link);
    stage.replaceChildren(imageFor(work.hero ?? work.cover, "stage-image", "eager"), copy);
    buttons.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(selections[index] === work));
    });
  }

  tabs.replaceChildren(...buttons);
  select(selections[0]);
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
  summary.append(imageFor(work.cover, "work-thumb"), heading, element("span", "work-status", work.status), expand);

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
  if (!list || !filter) return null;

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
    const focusSummary = link.classList.contains("stage-link") && event.detail === 0;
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
renderHero();
renderVideo(renderWorks());
