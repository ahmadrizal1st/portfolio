/** Plays whenever the home page is opened; the animation itself lives in index.css. */
export function startIntro() {
  const root = document.documentElement;
  const [navigation] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  if (
    location.pathname !== "/" ||
    // reload and back keep the visitor's scroll position instead
    (navigation && navigation.type !== "navigate") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  root.dataset.intro = "wait";

  const skipEvents = ["pointerdown", "wheel", "touchmove", "keydown"];
  const end = () => {
    if (!root.dataset.intro) return;
    delete root.dataset.intro;
    skipEvents.forEach((name) => removeEventListener(name, end));
    // opened at a section, e.g. /#about: glide there from the hero
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "smooth" });
  };
  skipEvents.forEach((name) => addEventListener(name, end, { passive: true }));

  let loaded = false;
  const play = () => {
    // background and prerendered tabs wait until someone is looking
    if (!loaded || document.hidden || root.dataset.intro !== "wait") return;
    root.dataset.intro = "play";
    setTimeout(end, 1300);
  };
  const load = () => {
    loaded = true;
    play();
  };
  document.addEventListener("visibilitychange", play);

  // the avatar is a large gif, but a slow network must not hold the page back
  const avatar = new Image();
  avatar.onload = load;
  avatar.src = "/images/avatar/avatar.gif";
  setTimeout(load, 1000);
}
