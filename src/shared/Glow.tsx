import React from "react";
import { Box, SxProps, Theme } from "@mui/material";

// Figma "Refined Version" background glows: an indigo #253275 shape at 60%
// opacity with a huge layer blur (Figma radius 500–600 ≈ CSS blur 250–300).
//
// Rendered at z-index -1 so it paints behind every section's content, and
// sections keep transparent backgrounds (the body is #020617) so a glow can
// bleed across a section seam like it does in Figma. The host section must be
// `position: relative`, must NOT create a stacking context (no zIndex,
// transform, filter, opacity or mask on it), and should use `overflowX: "clip"`
// so the glow doesn't cause sideways scrolling.
//
// Performance: a live `filter: blur(300px)` is very expensive, and Safari on
// retina Macs left whole sections blank trying to draw seven of them. So each
// glow is a pre-blurred image (src/assets/glows/glow-<w>x<h>-<blur>.png,
// rendered by Chrome's own blur at 1/8 size), drawn as a border-image outset
// over the area the blur would cover: the shape's box plus 3× the blur radius
// on every side. Box size, position and breakpoints are unchanged. A size without an image
// falls back to the live blur; to add one, render a new image for it.
const GLOW_IMAGES = import.meta.glob("../assets/glows/glow-*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const glowImage = (width: number, height: number, blur: number) =>
  GLOW_IMAGES[`../assets/glows/glow-${width}x${height}-${blur}.png`];

type GlowProps = {
  width: number;
  height: number;
  /** Figma layer-blur radius; CSS blur is half of it. */
  figmaBlur?: number;
  /** Figma fill opacity (0.6 for the page glows). */
  alpha?: number;
  sx?: SxProps<Theme>;
};

const Glow = ({ width, height, figmaBlur = 600, alpha = 0.6, sx }: GlowProps) => {
  const blur = figmaBlur / 2;
  const image = glowImage(width, height, blur);
  const spread = 3 * blur;

  return (
    <Box
      aria-hidden
      sx={[
        {
          position: "absolute",
          width: `${width}px`,
          height: `${height}px`,
          zIndex: -1,
          pointerEvents: "none",
        },
        image
          ? {
              // border-image with an outset paints outside the box without
              // adding to the page's scroll height (an oversized child or
              // pseudo-element would make the page taller, a blur doesn't).
              borderImageSource: `url(${image})`,
              borderImageSlice: "0 fill",
              borderImageWidth: 0,
              borderImageOutset: `${spread}px`,
              opacity: alpha,
            }
          : {
              borderRadius: "50%",
              background: `rgba(37, 50, 117, ${alpha})`,
              filter: `blur(${blur}px)`,
            },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
};

export default Glow;
