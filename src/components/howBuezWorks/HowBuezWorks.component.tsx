import React, { useEffect, useRef, useState } from "react";
// MUI Imports
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useTranslation } from "react-i18next";
import Glow from "../../shared/Glow";
import {
  CarouselArrowButton,
  fanSlotSx,
  relativeSlot,
  useSwipe,
} from "../../shared/fanCarousel";
// Assets
import Step1Image from "../../assets/christmas/stepPhone1.png";
import Step2Image from "../../assets/stepPhone2.png";
// Step 3 uses the same Active-tab screen (Sana) as Why Choose, so English and
// German show the same card. Step 4 is the updated Completed-tab screen.
import Step3Image from "../../assets/whyChoosePhone.png";
import Step4Image from "../../assets/completedTabPhone.png";
import Step5Image from "../../assets/stepPhone5.png";
// Swiss German screenshots.
import Step1ImageDe from "../../assets/de/postRequestPhone.png";
import Step2ImageDe from "../../assets/de/taskDetailPhone.png";
import Step3ImageDe from "../../assets/de/myRequestsPhone.png";
import Step4ImageDe from "../../assets/de/completedTabPhone.png";
import Step5ImageDe from "../../assets/de/completedTasksPhone.png";
import { useIsGerman } from "../../shared/useIsGerman";

const stepDefs = [
  { key: "post", image: Step1Image, imageDe: Step1ImageDe },
  { key: "browse", image: Step2Image, imageDe: Step2ImageDe },
  { key: "manage", image: Step3Image, imageDe: Step3ImageDe },
  { key: "complete", image: Step4Image, imageDe: Step4ImageDe },
  { key: "review", image: Step5Image, imageDe: Step5ImageDe },
];

const stackStyles = [
  { x: 0, scale: 1, blur: 0, opacity: 1 },
  { x: 28, scale: 0.82, blur: 1, opacity: 1.75 },
  { x: 49, scale: 0.7, blur: 2, opacity: 1.55 },
  { x: 67, scale: 0.6, blur: 3, opacity: 1.4 },
  { x: 82, scale: 0.52, blur: 4, opacity: 1.28 },
];

// Desktop stack motion. The phone that wraps round never travels across the
// stack (that crossing, plus z-index flipping mid-move, was the jerk):
// - forward: the front phone fades out slightly forward ("out"), then
//   reappears at the back by fading in only ("in", its position jumps while
//   invisible);
// - back: the phone due at the front is first parked, invisible, just in front
//   of the stack ("pre", no transition) and then glides + fades into place.
// Phones move with transforms only (GPU), never `left`.
const STACK_MS = 450;
const EXIT_STYLE = { x: -4, scale: 1.06, blur: 0, opacity: 0 };
type Wrap = { ids: number[]; stage: "out" | "in" | "pre" } | null;

const HowBuezWorks = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();
  const [activeStep, setActiveStepState] = useState(0);
  const [wrap, setWrap] = useState<Wrap>(null);
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const steps = stepDefs.map((def) => ({
    label: t(`howItWorks.steps.${def.key}.label`),
    title: t(`howItWorks.steps.${def.key}.title`),
    description: t(`howItWorks.steps.${def.key}.description`),
    image: isGerman && def.imageDe ? def.imageDe : def.image,
  }));

  const n = stepDefs.length;
  const setActiveStep = (target: number, dir?: 1 | -1) => {
    if (target === activeStep) return;
    clearTimers();
    const from = activeStep;
    const d = dir ?? (target > from ? 1 : -1);
    if (d === 1) {
      // Phones that were in front of the new active one go round to the back.
      const k = (target - from + n) % n;
      const ids = Array.from({ length: k }, (_, i) => (from + i) % n);
      setActiveStepState(target);
      setWrap({ ids, stage: "out" });
      timers.current.push(
        window.setTimeout(() => setWrap({ ids, stage: "in" }), STACK_MS),
        window.setTimeout(() => setWrap(null), STACK_MS * 2)
      );
    } else {
      // Phones coming round to the front enter from just in front of the stack.
      const k = (from - target + n) % n;
      const ids = Array.from({ length: k }, (_, i) => (target + i) % n);
      setWrap({ ids, stage: "pre" });
      timers.current.push(
        window.setTimeout(() => {
          setActiveStepState(target);
          setWrap(null);
        }, 30)
      );
    }
  };

  const handlePrev = () => setActiveStep((activeStep - 1 + n) % n, -1);
  const handleNext = () => setActiveStep((activeStep + 1) % n, 1);

  const swipe = useSwipe(handlePrev, handleNext);

  return (
    <Box
      id="howItWorks"
      sx={{
        position: "relative",
        // Transparent (body is #020617) so the page glows show; see shared/Glow.
        overflowX: "clip",
        py: { xs: "70px", md: "96px" },
        px: { xs: "15px", md: "20px" },
        textAlign: "center",
      }}
    >
      {/* Figma Vector 4: left edge, level with the lower half of the coverflow. */}
      <Glow
        width={597}
        height={340}
        sx={{ display: { xs: "none", md: "block" }, top: "350px", left: "-513px" }}
      />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography
          component="h2"
          sx={{
            color: "#ffffff",
            fontSize: { xs: "28px", md: "34px" },
            fontWeight: 500,
            lineHeight: 1.2,
            mb: { xs: "12px", md: "16px" },
          }}
        >
          {t("howItWorks.title")}
        </Typography>

        <Typography
          component="p"
          sx={{
            color: "#e5e7eb",
            fontSize: "16px",
            margin: "0 auto",
            mb: { xs: "60px", md: "70px" },
          }}
        >
          {t("howItWorks.subtitle")}
        </Typography>

        <Box
          sx={{
            position: "relative",
            maxWidth: "1300px",
            margin: "0 auto",
            px: { xs: "0", md: "70px" },
          }}
        >
          <IconButton
            onClick={handlePrev}
            sx={{
              display: { xs: "none", lg: "inline-flex" },
              position: "absolute",
              left: "-10px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              color: "#ffffff",
              width: "48px",
              height: "48px",
              zIndex: 10,
              "&:hover": { background: "rgba(255, 255, 255, 0.2)" },
            }}
          >
            <ArrowBackIosNewIcon sx={{ fontSize: "18px" }} />
          </IconButton>

          <IconButton
            onClick={handleNext}
            sx={{
              display: { xs: "none", lg: "inline-flex" },
              position: "absolute",
              right: "-10px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              color: "#ffffff",
              width: "48px",
              height: "48px",
              zIndex: 10,
              "&:hover": { background: "rgba(255, 255, 255, 0.2)" },
            }}
          >
            <ArrowForwardIosIcon sx={{ fontSize: "18px" }} />
          </IconButton>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              alignItems: "center",
              gap: { xs: "40px", lg: "40px" },
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", lg: "350px" },
                flexShrink: 0,
                textAlign: { xs: "center", lg: "left" },
              }}
            >
              <Box
                sx={{
                  display: "inline-block",
                  background: "rgba(107,114,128,0.2)",
                  border: "1px solid rgba(107,114,128,0.4)",
                  backdropFilter: "blur(20px)",
                  borderRadius: "999px",
                  padding: "4px 12px",
                  mb: "20px",
                }}
              >
                <Typography sx={{ color: "#C4C8D2", fontSize: "14px", lineHeight: "18px" }}>
                  {t("howItWorks.stepLabel", { number: activeStep + 1 })}
                </Typography>
              </Box>

              <Typography
                sx={{
                  color: "#ffffff",
                  fontSize: { xs: "26px", md: "32px" },
                  fontWeight: 700,
                  mb: "16px",
                }}
              >
                {steps[activeStep].title}
              </Typography>
              <Typography
                sx={{
                  color: "#94a3b8",
                  fontSize: "16px",
                  lineHeight: 1.6,
                  // whiteSpace: { md: "nowrap" },
                }}
              >
                {steps[activeStep].description}
              </Typography>
            </Box>

            {/* Mobile & tablet: the steps as a fan carousel (active phone in
                the centre, neighbours peeking at the sides), swipeable, with
                the prev/next arrows and a step counter underneath. */}
            <Box
              sx={{
                display: { xs: "flex", lg: "none" },
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
                width: "100%",
              }}
            >
              <Box
                {...swipe}
                sx={{ display: "grid", width: "100%", touchAction: "pan-y" }}
              >
                {steps.map((step, index) => {
                  const rel = relativeSlot(index, activeStep, steps.length);
                  return (
                    <Box
                      key={index}
                      component="img"
                      src={step.image}
                      alt={step.title}
                      onClick={() => setActiveStep(index)}
                      sx={{
                        gridColumn: 1,
                        gridRow: 1,
                        justifySelf: "center",
                        alignSelf: "center",
                        // Leaves ~50px of each neighbour peeking on a 360px phone.
                        width: { xs: "min(260px, 100vw - 100px)", md: "260px" },
                        height: "auto",
                        borderRadius: "24px",
                        cursor: rel === 0 ? "default" : "pointer",
                        boxShadow: rel === 0 ? "0 20px 50px rgba(0,0,0,0.5)" : "none",
                        ...fanSlotSx(rel),
                      }}
                    />
                  );
                })}
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <CarouselArrowButton direction="prev" onClick={handlePrev} label="Previous step" />
                <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", minWidth: "40px" }}>
                  {activeStep + 1} / {steps.length}
                </Typography>
                <CarouselArrowButton direction="next" onClick={handleNext} label="Next step" />
              </Box>
            </Box>

            {/* Fanned stack — desktop only */}
            <Box
              sx={{
                flex: 1,
                width: "100%",
                height: "560px",
                position: "relative",
                display: { xs: "none", lg: "flex" },
                alignItems: "center",
                justifyContent: "flex-start",
                py: "50px",
              }}
            >
              {steps.map((step, index) => {
                const offset = (index - activeStep + n) % n;
                const wrapping = wrap?.ids.includes(index) ? wrap.stage : null;
                const style =
                  wrapping === "out" || wrapping === "pre" ? EXIT_STYLE : stackStyles[offset];
                const ease = `${STACK_MS}ms ease`;
                const transition =
                  wrapping === "pre"
                    ? "none"
                    : wrapping === "in"
                      ? `opacity ${ease}`
                      : `transform ${ease}, opacity ${ease}, filter ${ease}`;
                return (
                  // Outer layer: horizontal slot (translateX % of the stack
                  // width); inner image: scale + blur.
                  <Box
                    key={index}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      pointerEvents: "none",
                      transform: `translateX(${style.x}%)`,
                      opacity: Math.min(style.opacity, 1),
                      transition,
                      willChange: "transform, opacity",
                      zIndex: wrapping === "out" || wrapping === "pre" ? 6 : 5 - offset,
                    }}
                  >
                    <Box
                      component="img"
                      src={step.image}
                      alt={step.title}
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: 0,
                        width: "260px",
                        height: "auto",
                        transform: `translateY(-50%) scale(${style.scale})`,
                        transformOrigin: "left center",
                        filter: `blur(${style.blur}px)`,
                        transition,
                        willChange: "transform, filter",
                        borderRadius: "24px",
                        boxShadow: offset === 0 ? "0 20px 50px rgba(0,0,0,0.5)" : "none",
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            position: "relative",
            display: { xs: "none", lg: "flex" },
            justifyContent: "center",
            alignItems: "center",
            // Never wrap: longer (e.g. German) labels shrink the connectors instead.
            flexWrap: "nowrap",
            width: "100%",
            maxWidth: "1199px",
            height: { lg: "71px" },
            margin: "0 auto",
            mt: { xs: "50px", md: "30px" },
            padding: { xs: "16px 20px", lg: "0 16px" },
            borderRadius: "35.5px",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              borderRadius: "35.5px",
              padding: "1px",
              background: "linear-gradient(90deg, #253275, #1A2358)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none",
            },
          }}
        >
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <Box
                onClick={() => setActiveStep(index)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  cursor: "pointer",
                  opacity: index === activeStep ? 1 : 0.3,
                  transition: "opacity 0.3s ease",
                }}
              >
                <Box
                  sx={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    background: "#6B7280",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: index === activeStep ? 500 : 400,
                    whiteSpace: "nowrap",
                  }}
                >
                  {step.label}
                </Typography>
              </Box>

              {index < steps.length - 1 && (
                <Box
                  sx={{
                    flex: "0 1 52px",
                    minWidth: "12px",
                    height: "2px",
                    borderRadius: "1px",
                    background: "rgba(201,207,238,0.6)",
                    opacity: index === activeStep ? 1 : 0.3,
                    transition: "opacity 0.3s ease",
                    mx: { lg: "12px", xl: "20px" },
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default HowBuezWorks;
