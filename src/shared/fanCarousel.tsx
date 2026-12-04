import React, { useRef } from "react";
import { IconButton, SxProps, Theme } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// Mobile "fan" carousel shared by How BUEZ Works, Our Features and Pricing
// (the mobile take on the ExploreBuez fan): the active item sits in the
// centre on top, its neighbours peek out at the sides smaller and dimmed,
// and changing item slides everything with the same 0.5s ease.
//
// Layout recipe: put every item in the same cell of a one-cell grid
// (gridColumn 1, gridRow 1, justifySelf center) so the container is as tall
// as the tallest item, then spread `fanSlotSx(...)` on each one. The host
// section clips sideways (overflowX: "clip"), so the peeking neighbours are
// cut off at the screen edge.

export const FAN_TRANSITION = "transform 0.5s ease, opacity 0.5s ease";

/** Position of `index` relative to `active`, wrapped to -⌊n/2⌋…⌊n/2⌋. */
export const relativeSlot = (index: number, active: number, count: number) => {
  const half = Math.floor(count / 2);
  return ((((index - active + half) % count) + count) % count) - half;
};

/** Transform / opacity / stacking for an item `rel` slots from the centre. */
export const fanSlotSx = (
  rel: number,
  { shift = 62, sideScale = 0.82, sideOpacity = 0.55 } = {}
) => {
  const d = Math.abs(rel);
  const scale = d === 0 ? 1 : d === 1 ? sideScale : sideScale * 0.85;
  return {
    // translateX % is of the item's own width, so the peek scales with it.
    transform: `translateX(${rel * shift}%) scale(${scale})`,
    opacity: d === 0 ? 1 : d === 1 ? sideOpacity : 0,
    zIndex: 5 - d,
    transition: FAN_TRANSITION,
  };
};

/**
 * One-at-a-time variant, matching ExploreBuez on mobile: items share one
 * spot; the outgoing one shrinks to nothing from its centre while fading
 * out, and the incoming one grows from nothing (0.5s ease). Visibility flips
 * after the shrink so hidden items can't be tapped or read by screen readers.
 */
export const singleSlotSx = (isActive: boolean, hiddenScale = 0) => ({
  transform: `scale(${isActive ? 1 : hiddenScale})`,
  opacity: isActive ? 1 : 0,
  visibility: isActive ? "visible" : "hidden",
  zIndex: isActive ? 2 : 1,
  transition: `${FAN_TRANSITION}, visibility 0s linear ${isActive ? "0s" : "0.5s"}`,
});

/** Horizontal swipe → prev/next; vertical drags are left to page scrolling. */
export const useSwipe = (onPrev: () => void, onNext: () => void) => {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s.x;
      const dy = t.clientY - s.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
  };
};

/** Round prev/next button used under the mobile carousels. */
export const CarouselArrowButton = ({
  direction,
  onClick,
  label,
  sx,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
  sx?: SxProps<Theme>;
}) => (
  <IconButton
    onClick={onClick}
    aria-label={label}
    sx={[
      {
        background: "rgba(255, 255, 255, 0.1)",
        color: "#ffffff",
        width: "44px",
        height: "44px",
        "&:hover": { background: "rgba(255, 255, 255, 0.2)" },
      },
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}
  >
    {direction === "prev" ? (
      <ArrowBackIosNewIcon sx={{ fontSize: "18px" }} />
    ) : (
      <ArrowForwardIosIcon sx={{ fontSize: "18px" }} />
    )}
  </IconButton>
);
