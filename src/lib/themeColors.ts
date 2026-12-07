/**
 * Canvas drawings cannot use CSS variables directly, so the scenes read the
 * theme tokens (e.g. "--primary": "221 83% 53%") and build colour strings.
 */
export const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "0 0% 50%";

/** `hsl(<token> / alpha)` — CSS Color 4 syntax, supported by canvas. */
export const hslToken = (name: string, alpha = 1) => `hsl(${token(name)} / ${alpha})`;

export const isDarkTheme = () => document.documentElement.classList.contains("dark");

/** Calls `cb` whenever the theme class on <html> changes. Returns a cleanup function. */
export const onThemeChange = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
};
