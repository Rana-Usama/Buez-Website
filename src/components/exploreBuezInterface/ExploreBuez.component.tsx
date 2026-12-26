// React
import React, { useState } from "react";
// MUI Imports
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useTranslation } from "react-i18next";
import Glow from "../../shared/Glow";
import { CarouselArrowButton, useSwipe } from "../../shared/fanCarousel";
// Assets
import ExplorePhone1 from "../../assets/christmas/explorePhone1.png";
import ExplorePhone2 from "../../assets/christmas/explorePhone2.png";
import ExplorePhone3 from "../../assets/christmas/explorePhone3.png";
import ExplorePhone4 from "../../assets/christmas/explorePhone4.png";
import ExplorePhone5 from "../../assets/christmas/explorePhone5.png";

import ExplorePhone1De from "../../assets/de/premiumPhone.png";
import ExplorePhone2De from "../../assets/de/postRequestPhone.png";
import ExplorePhone3De from "../../assets/de/homePhone.png";
import ExplorePhone4De from "../../assets/de/choosePlanPhone.png";
import ExplorePhone5De from "../../assets/de/founderPhone.png";
import { useIsGerman } from "../../shared/useIsGerman";

const imagesDe = [
  ExplorePhone1De,
  ExplorePhone2De,
  ExplorePhone3De,
  ExplorePhone4De,
  ExplorePhone5De,
];

const images = [
  ExplorePhone1,
  ExplorePhone2,
  ExplorePhone3,
  ExplorePhone4,
  ExplorePhone5,
];

// Fan layout from the Figma SVG (relative to the container center):
// slots -2..2 → center offset, width, z-index (mobile), and for the desktop
// 3D cover-flow a depth (px) and an inward turn (deg).
//
// Desktop is real 3D (perspective + preserve-3d) rather than z-index: the
// phones overlap, and with flat layers the browser had to flip which one is
// in front at some instant mid-move, which showed as a jerk in the centre.
// In 3D, which phone covers which is worked out per pixel every frame as the
// phones turn and move, so the overlap changes continuously.
const slots: Record<
  number,
  { offset: number; width: number; z: number; depth: number; turn: number }
> = {
  [-2]: { offset: -367, width: 249, z: 3, depth: -70, turn: 24 },
  [-1]: { offset: -195, width: 272, z: 4, depth: -10, turn: 16 },
  [0]: { offset: 0, width: 309, z: 5, depth: 0, turn: 0 },
  [1]: { offset: 195, width: 272, z: 4, depth: -10, turn: -16 },
  [2]: { offset: 367, width: 249, z: 3, depth: -70, turn: -24 },
};

const ExploreBuez = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();
  const screens = isGerman ? imagesDe : images;
  const [active, setActive] = useState(2);

  const prev = () => setActive((a) => (a + images.length - 1) % images.length);
  const next = () => setActive((a) => (a + 1) % images.length);
  const swipe = useSwipe(prev, next);

  const arrowSx = {
    display: { xs: "none", md: "inline-flex" },
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 10,
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    color: "#ffffff",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    "&:hover": {
      background: "rgba(255, 255, 255, 0.2)",
    },
  } as const;

  return (
    <Box
      id="exploreBuez"
      sx={{
        // Navy shadow band under PricingPlan's snowbanks (Figma): lighter navy
        // at the top, fading to the page colour. Starts from the same
        // rgb(22,28,72) PricingPlan ends on, so the seam is invisible.
        background:
          "linear-gradient(to bottom, rgb(22,28,72) 0px, rgba(22,28,72,0.55) 50px, rgba(22,28,72,0) 120px)",
        pb: { xs: "70px", md: "96px" },
        // Below lg Pricing ends with its snow scenery, so the normal 70 / 96px;
        // at lg the scenery sits beside the cards and the section ends at the
        // cards, so this supplies the whole 192px gap.
        pt: { xs: "70px", md: "96px", lg: "192px" },
        px: { xs: "15px", md: "20px" },
        textAlign: "center",
        minHeight: "600px",
        overflowX: "clip",
        position: "relative",
      }}
    >
      {/* Figma Vector 6: centred under the phone fan, bleeding down towards
          the Download App card. */}
      <Glow
        width={874}
        height={690}
        sx={{ top: { xs: "420px", md: "520px" }, left: "calc(50% - 415px)" }}
      />
      <Box
        sx={{
          maxWidth: "1428px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "#ffffff",
            fontSize: { xs: "28px", md: "34px" },
            fontWeight: 500,
            lineHeight: 1.2,
            mb: { xs: "12px", md: "16px" },
            position: "relative",
          }}
        >
          {t("explore.title")}
        </Typography>
        <Typography
          component="p"
          sx={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "16px",
            lineHeight: 1.7,
            maxWidth: { xs: "100%", lg: "990px" },
            margin: "0 auto",
            mb: { xs: "40px", md: "50px" },
            position: "relative",
          }}
        >
          {t("explore.subtitle")}
        </Typography>

        {/* Fanned phone stack */}
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={prev}
            sx={{ ...arrowSx, left: "10px" }}
          >
            <ArrowBackIosNewIcon sx={{ fontSize: "20px" }} />
          </IconButton>
          <IconButton
            onClick={next}
            sx={{ ...arrowSx, right: "10px" }}
          >
            <ArrowForwardIosIcon sx={{ fontSize: "20px" }} />
          </IconButton>

          <Box
            {...swipe}
            sx={{
              position: "relative",
              // xs: fits the widest mobile phone (images are ~2.01:1 tall).
              // --fan shrinks the whole desktop fan on 900–1199px screens.
              "--fan": { md: 0.75, lg: 1 },
              height: { xs: "calc(min(300px, 100vw - 60px) * 2.01 + 8px)", md: "calc(620px * var(--fan))" },
              touchAction: "pan-y",
              perspective: { md: "1600px" },
              transformStyle: { md: "preserve-3d" },
            }}
          >
            {screens.map((img, index) => {
              // slot -2..2 relative to the active phone
              const rel =
                ((index - active + 2 + images.length) % images.length) - 2;
              const slot = slots[rel];
              return (
                <Box
                  key={index}
                  component="img"
                  src={img}
                  alt={`BUEZ Interface ${index + 1}`}
                  onClick={() => setActive(index)}
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: {
                      xs: rel === 0 ? "min(300px, 100vw - 60px)" : "0px",
                      md: `calc(${slot.width}px * var(--fan))`,
                    },
                    height: "auto",
                    transform: {
                      xs: "translate(-50%, -50%)",
                      md: `translate(calc(-50% + ${slot.offset}px * var(--fan)), -50%) translateZ(${slot.depth}px) rotateY(${slot.turn}deg)`,
                    },
                    // Mobile only; desktop stacking comes from the 3D depth.
                    zIndex: { xs: slot.z, md: "auto" },
                    cursor: rel === 0 ? "default" : "pointer",
                    transition: "all 0.5s ease",
                    opacity: { xs: rel === 0 ? 1 : 0, md: 1 },
                  }}
                />
              );
            })}
          </Box>

          {/* Dots — on mobile the prev/next arrows sit either side of them */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              mt: { xs: "24px", md: "36px" },
            }}
          >
            <CarouselArrowButton
              direction="prev"
              onClick={prev}
              label="Previous screen"
              sx={{ display: { xs: "inline-flex", md: "none" }, mr: "10px" }}
            />
            {images.map((_, index) => (
              <Box
                key={index}
                onClick={() => setActive(index)}
                sx={{
                  width: index === active ? "12px" : "8px",
                  height: index === active ? "12px" : "8px",
                  borderRadius: "50%",
                  background:
                    index === active ? "#ffffff" : "rgba(255, 255, 255, 0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
            <CarouselArrowButton
              direction="next"
              onClick={next}
              label="Next screen"
              sx={{ display: { xs: "inline-flex", md: "none" }, ml: "10px" }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
export default ExploreBuez;
