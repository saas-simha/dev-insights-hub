/** Scrolls to a home-page section and moves focus to it for keyboard users. */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  // Move focus for keyboard and screen-reader users without a second scroll.
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  return true;
};
