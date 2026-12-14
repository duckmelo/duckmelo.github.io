const legacyPanels = new Map([
  ["work-game", "module-games"],
  ["work-tool", "module-tools"],
]);

export function initModuleNavigation(root, navigation) {
  const links = [...navigation.querySelectorAll("a[href^='#']"), document.querySelector(".site-contact")];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const header = navigation.closest("header");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let current;
  let frame;

  function markCurrent() {
    frame = null;
    const threshold = header.offsetHeight + Math.min(140, innerHeight * 0.18);
    let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      active = location.hash === "#contact" ? sections.length - 1 : sections.length - 2;
    }
    const selected = links[Math.max(0, active)];
    if (current === selected) return;
    current?.removeAttribute("aria-current");
    selected.setAttribute("aria-current", "location");
    current = selected;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(markCurrent);
  }

  function reveal(hash, instant = false) {
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(legacyPanels.get(id) ?? id);
    if (!target || !root.contains(target)) return;
    const behavior = instant || reducedMotion.matches ? "instant" : "smooth";
    target.scrollIntoView({ block: "start", behavior });
    schedule();
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href^='#']");
    if (link?.hash && link.hash === location.hash) reveal(link.hash);
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", () => {
    reveal(location.hash);
    schedule();
  });
  reveal(location.hash, true);
  markCurrent();
}
