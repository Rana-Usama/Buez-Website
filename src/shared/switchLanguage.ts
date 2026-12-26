import type { i18n as I18n } from "i18next";
import { flushSync } from "react-dom";

// Smooth language switching:
//  1. preloadLanguageImages() is called when a language menu opens, so the
//     other language's phone screenshots are already downloading before the
//     user picks one (nothing extra is loaded for visitors who never switch).
//  2. switchLanguage() waits (briefly) until those images are decoded, then uses
//     the browser's View Transitions API to cross-dissolve the old page into the
//     new one: the page is never blank and nothing pops in. Browsers without the
//     API (or with reduced motion) simply switch instantly.

// URL lists only: the files are already part of the build; this just lets us
// warm the browser cache. Keep in sync with the images the sections swap.
const deImages = Object.values(
  import.meta.glob("../assets/de/*.png", { eager: true, query: "?url", import: "default" })
) as string[];

const enImages = Object.values(
  import.meta.glob(
    [
      "../assets/christmas/heroPhoneNew.png",
      "../assets/christmas/whatIsPhoneBack.png",
      "../assets/christmas/whatIsPhoneFront.png",
      "../assets/christmas/stepPhone1.png",
      "../assets/stepPhone2.png",
      "../assets/whyChoosePhone.png",
      "../assets/completedTabPhone.png",
      "../assets/stepPhone5.png",
      "../assets/christmas/featurePhone.png",
      "../assets/christmas/founderPhone.png",
      "../assets/locationPhone.png",
      "../assets/profileRankingPhone.png",
      "../assets/themePhone.png",
      "../assets/christmas/explorePhone*.png",
      "../assets/christmas/downloadPhone.png",
    ],
    { eager: true, query: "?url", import: "default" }
  )
) as string[];

const cache = new Map<string, HTMLImageElement>();

const imagesFor = (code: string) => (code.startsWith("de") ? deImages : enImages);

export const preloadLanguageImages = (code: string) => {
  for (const src of imagesFor(code)) {
    if (cache.has(src)) continue;
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    cache.set(src, img);
  }
};

const MAX_IMAGE_WAIT_MS = 400;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const imagesReady = (code: string) => {
  const decodes = imagesFor(code).map((src) => cache.get(src)?.decode().catch(() => {}));
  return Promise.race([Promise.all(decodes), wait(MAX_IMAGE_WAIT_MS)]);
};

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export const switchLanguage = async (i18n: I18n, code: string) => {
  if (i18n.resolvedLanguage === code) return;

  // The current page stays on screen (and usable) while the new screenshots
  // finish decoding, so the swap below has nothing left to load.
  preloadLanguageImages(code);
  await imagesReady(code);

  // flushSync makes React render the new language synchronously, so the
  // browser's "after" snapshot already contains it. (i18next switches
  // synchronously here because the translations are bundled.)
  const apply = () => {
    flushSync(() => {
      i18n.changeLanguage(code);
    });
  };

  const doc = document as ViewTransitionDoc;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduceMotion) {
    apply();
    return;
  }
  doc.startViewTransition(apply);
};
