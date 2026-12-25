// Space left between the bottom of the fixed navbar and the section content.
const GAP_BELOW_HEADER = 24;

// Where the visible content of an anchor starts, in page coordinates. Section
// anchors carry their own top padding; empty spacer anchors (#about,
// #downloadApp) are followed by the section they stand in for.
const contentTop = (anchor: HTMLElement) => {
  const box =
    anchor.childElementCount === 0 && anchor.nextElementSibling instanceof HTMLElement
      ? anchor.nextElementSibling
      : anchor;
  const padding = parseFloat(getComputedStyle(box).paddingTop) || 0;
  return box.getBoundingClientRect().top + window.scrollY + padding;
};

/**
 * Scrolls so the section's content sits just below the fixed promo bar +
 * navbar, instead of scrollIntoView's top edge (which hides it underneath).
 * Re-checks once after the smooth scroll, in case images above it finished
 * loading and pushed the section down.
 */
export const scrollToHash = (hash: string) => {
  const anchor = document.querySelector<HTMLElement>(hash);
  if (!anchor) return;

  const targetY = () => {
    const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    return Math.max(0, contentTop(anchor) - headerBottom - GAP_BELOW_HEADER);
  };

  window.scrollTo({ top: targetY(), behavior: "smooth" });
  window.setTimeout(() => {
    const y = targetY();
    if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "smooth" });
  }, 900);
};
