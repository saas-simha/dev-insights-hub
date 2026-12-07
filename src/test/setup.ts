import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// jsdom has no layout observers; the page uses them for scroll reveals,
// the active-section highlight and the canvas visual.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
Object.assign(globalThis, {
  IntersectionObserver: globalThis.IntersectionObserver ?? NoopObserver,
  ResizeObserver: globalThis.ResizeObserver ?? NoopObserver,
});
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
// jsdom does not implement canvas; the visual must cope with a missing context.
HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;
