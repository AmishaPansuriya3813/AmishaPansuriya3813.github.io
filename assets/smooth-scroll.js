// Smooth scrolling for every page of this site, loaded right after /assets/lenis.min.js (Lenis 1.3.30, MIT, kept
// unedited so it can be swapped for a newer release). Lenis eases wheel and anchor-link scrolls; touch keeps the
// phone's own scrolling. Reduce Motion, or Lenis failing to load, leaves the browser's native scroll.
//
// A page whose drawing follows the scroll registers it with smoothScroll.onScroll(fn): fn runs once per frame, in
// the same frame the page moves, so a scroll-driven marker never lags or steps behind the content.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = !reduce && window.Lenis ? new Lenis({ autoRaf: true, anchors: true }) : null;
  const listeners = [];
  let queued = false;
  const run = () => {
    queued = false;
    listeners.forEach((fn) => fn());
  };
  if (lenis) lenis.on("scroll", run);
  else addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
  window.smoothScroll = { lenis, onScroll: (fn) => listeners.push(fn) };
})();
