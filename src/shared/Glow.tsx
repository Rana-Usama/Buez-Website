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
type GlowProps = {
  width: number;
  height: number;
  /** Figma layer-blur radius; CSS blur is half of it. */
  figmaBlur?: number;
  /** Figma fill opacity (0.6 for the page glows). */
  alpha?: number;
  sx?: SxProps<Theme>;
};

const Glow = ({ width, height, figmaBlur = 600, alpha = 0.6, sx }: GlowProps) => (
  <Box
    aria-hidden
    sx={[
      {
        position: "absolute",
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: "50%",
        background: `rgba(37, 50, 117, ${alpha})`,
        filter: `blur(${figmaBlur / 2}px)`,
        zIndex: -1,
        pointerEvents: "none",
      },
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}
  />
);

export default Glow;
