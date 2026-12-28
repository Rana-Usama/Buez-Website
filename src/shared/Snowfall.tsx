import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, SxProps, Theme } from "@mui/material";

/**
 * Decorative falling-snow layer (Figma "Snowfall • 24s motion").
 *
 * Three depth layers like the design — distant (tiny, faint, slow), middle,
 * near (bigger, brighter, faster). Pure CSS: each flake is a full-height
 * column that translates by its *own* height (= the container height), so the
 * flake travels top → bottom of whatever box it is dropped into without any JS
 * measuring. Positions come from a seeded PRNG so they are stable across
 * renders and identical between visits.
 *
 * Drop it as the first child of a `position: relative; overflow: hidden`
 * section; it is absolutely positioned, ignores pointer events and freezes into
 * a scattered static field under `prefers-reduced-motion`.
 */

type Layer = {
  name: "distant" | "middle" | "near";
  count: number;
  size: [number, number];
  opacity: [number, number];
  duration: [number, number]; // seconds per fall
  sway: [number, number]; // px of horizontal drift
};

const LAYERS: Layer[] = [
  // Sway is deliberately small — the Figma motion only nudges flakes sideways.
  {
    name: "distant",
    count: 70,
    size: [2, 3],
    opacity: [0.15, 0.35],
    duration: [20, 28],
    sway: [1, 2],
  },
  {
    name: "middle",
    count: 46,
    size: [3, 5],
    opacity: [0.3, 0.55],
    duration: [14, 20],
    sway: [1.5, 3],
  },
  {
    name: "near",
    count: 19,
    size: [5, 7],
    opacity: [0.5, 0.8],
    duration: [10, 14],
    sway: [2, 4],
  },
];

// mulberry32 — tiny deterministic PRNG
const prng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Props = {
  /** 0–1 multiplier on flake count (footer uses a lighter dusting). */
  density?: number;
  /** Different seeds keep stacked sections from looking copy-pasted. */
  seed?: number;
  color?: string;
  zIndex?: number;
  /** Multiplier on flake diameter (pricing/footer want bigger flakes than the defaults). */
  sizeScale?: number;
  /**
   * Fade flakes out towards the bottom of the layer, as a % of its height where
   * the fade starts (footer: snow drifts off the ridge and disappears midway).
   */
  fadeFrom?: number;
  /** Extra styles for the layer box — typically top/height to limit where snow falls. */
  sx?: SxProps<Theme>;
};

const Snowfall = ({
  density = 1,
  seed = 1,
  color = "#ffffff",
  zIndex = 0,
  sizeScale = 1,
  fadeFrom,
  sx,
}: Props) => {
  const flakes = useMemo(() => {
    const rand = prng(seed);
    const between = ([a, b]: [number, number]) => a + rand() * (b - a);
    return LAYERS.flatMap((layer) =>
      Array.from({ length: Math.round(layer.count * density) }, (_, i) => {
        const duration = between(layer.duration);
        return {
          key: `${layer.name}-${i}`,
          layer: layer.name,
          left: rand() * 100,
          size: between(layer.size) * sizeScale,
          opacity: between(layer.opacity),
          duration,
          // Negative delay = flake starts mid-fall, so the field is full on load.
          delay: -rand() * duration,
          sway: between(layer.sway),
          swayDuration: between([6, 10]),
          staticY: rand() * 100,
        };
      }),
    );
  }, [density, seed, sizeScale]);

  // Off-screen snow is taken out of rendering entirely (not just paused), so
  // the browser drops its ~100 animated layers; Safari otherwise ran out of
  // graphics memory and left sections blank. It comes back 200px before the
  // section scrolls into view, so nobody sees it start.
  const layerRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box
      ref={layerRef}
      aria-hidden
      data-offscreen={onScreen ? undefined : ""}
      sx={[
        {
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex,
          ...(fadeFrom !== undefined && {
            maskImage: `linear-gradient(to bottom, #000 ${fadeFrom}%, transparent 100%)`,
            WebkitMaskImage: `linear-gradient(to bottom, #000 ${fadeFrom}%, transparent 100%)`,
          }),
          "@keyframes buezSnowFall": {
            from: { transform: "translate3d(0, -2%, 0)" },
            to: { transform: "translate3d(0, 102%, 0)" },
          },
          "@keyframes buezSnowSway": {
            "0%, 100%": { transform: "translateX(calc(var(--sway) * -1))" },
            "50%": { transform: "translateX(var(--sway))" },
          },
          "& .flake-col": {
            position: "absolute",
            top: 0,
            height: "100%",
            animationName: "buezSnowFall",
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            willChange: "transform",
          },
          "& .flake": {
            borderRadius: "50%",
            background: color,
            animationName: "buezSnowSway",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
          },
          // Phones get a lighter field — the distant layer is barely visible there anyway.
          "& .flake-col.distant": { display: { xs: "none", md: "block" } },
          "&[data-offscreen] .flake-col": { display: "none !important" },
          "@media (prefers-reduced-motion: reduce)": {
            "& .flake-col": {
              animation: "none",
              transform: "translateY(var(--static-y))",
            },
            "& .flake": { animation: "none" },
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {flakes.map((f) => (
        <div
          key={f.key}
          className={`flake-col ${f.layer}`}
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--static-y": `${f.staticY}%`,
            } as React.CSSProperties
          }
        >
          <div
            className="flake"
            style={
              {
                width: `${f.size}px`,
                height: `${f.size}px`,
                opacity: f.opacity,
                animationDuration: `${f.swayDuration}s`,
                animationDelay: `${f.delay}s`,
                "--sway": `${f.sway}px`,
              } as React.CSSProperties
            }
          />
        </div>
      ))}
    </Box>
  );
};

export default Snowfall;
