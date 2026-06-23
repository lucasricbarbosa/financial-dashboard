// Adds custom matchers like `toBeInTheDocument`, `toBeDisabled`, etc.
import "@testing-library/jest-dom";

/**
 * jsdom doesn't implement a handful of DOM APIs that Radix primitives (e.g. the
 * Popover used by the filter dropdowns) depend on. Stub them so interaction
 * tests can open and operate those components.
 */
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver ??=
  ResizeObserverStub as unknown as typeof ResizeObserver;

Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.setPointerCapture ??= () => {};
Element.prototype.releasePointerCapture ??= () => {};
Element.prototype.scrollIntoView ??= () => {};
