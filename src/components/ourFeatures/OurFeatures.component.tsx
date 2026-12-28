import React, { useState } from "react";
// MUI Imports
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { CarouselArrowButton, singleSlotSx, useSwipe } from "../../shared/fanCarousel";
// Assets
import FounderBadgeIcon from "../../assets/featureTrialGift.svg";
import LocationTaskIcon from "../../assets/featureLocationTask.png";
import ShareTasksIcon from "../../assets/featureShareTasksNew.png";
import ProfileRankingIcon from "../../assets/featureProfileRankingNew.png";
import MultiLanguageIcon from "../../assets/featureMultiLanguage.png";
import ThemeIcon from "../../assets/featureTheme.png";
import FounderPhoneImage from "../../assets/christmas/founderPhone.png";
import LocationPhoneImage from "../../assets/locationPhone.png";
// Same Active-tab screen (Sana) as Why Choose, matching the German version.
import ShareTasksPhoneImage from "../../assets/whyChoosePhone.png";
import ProfileRankingPhoneImage from "../../assets/profileRankingPhone.png";
import MultiLanguagePhoneImage from "../../assets/multiLanguagePhone.png";
import ThemePhoneImage from "../../assets/themePhone.png";
import ChristmasGiftIcon from "../../assets/christmas/giftFlat.svg";
import ChristmasPhoneImage from "../../assets/christmas/featurePhone.png";

import ChristmasPhoneImageDe from "../../assets/de/choosePlanPhone.png";
import FounderPhoneImageDe from "../../assets/de/founderPhone.png";
import ShareTasksPhoneImageDe from "../../assets/de/myRequestsPhone.png";
import LocationPhoneImageDe from "../../assets/de/locationPhone.png";
import ProfileRankingPhoneImageDe from "../../assets/de/profileRankingPhone.png";
import ThemePhoneImageDe from "../../assets/de/themePhone.png";
import { useIsGerman } from "../../shared/useIsGerman";

// imageDe: Swiss German screenshot; features without one keep the English image.
const featureDefs = [
  { key: "christmas", icon: ChristmasGiftIcon, image: ChristmasPhoneImage, imageDe: ChristmasPhoneImageDe, festive: true },
  { key: "founder", icon: FounderBadgeIcon, image: FounderPhoneImage, imageDe: FounderPhoneImageDe },
  { key: "location", icon: LocationTaskIcon, image: LocationPhoneImage, imageDe: LocationPhoneImageDe },
  { key: "share", icon: ShareTasksIcon, image: ShareTasksPhoneImage, imageDe: ShareTasksPhoneImageDe },
  { key: "ranking", icon: ProfileRankingIcon, image: ProfileRankingPhoneImage, imageDe: ProfileRankingPhoneImageDe },
  { key: "language", icon: MultiLanguageIcon, image: MultiLanguagePhoneImage },
  { key: "theme", icon: ThemeIcon, image: ThemePhoneImage, imageDe: ThemePhoneImageDe },
];

const OurFeatures = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();
  const [activeFeature, setActiveFeature] = useState(0);
  const count = featureDefs.length;
  const prevFeature = () => setActiveFeature((a) => (a + count - 1) % count);
  const nextFeature = () => setActiveFeature((a) => (a + 1) % count);
  const swipe = useSwipe(prevFeature, nextFeature);

  const features = featureDefs.map((def) => ({
    title: t(`features.items.${def.key}.title`),
    description: t(`features.items.${def.key}.description`),
    tooltip: t(`features.items.${def.key}.tooltip`),
    icon: def.icon,
    image: isGerman && def.imageDe ? def.imageDe : def.image,
    festive: "festive" in def && def.festive,
  }));

  const activeCardBackground = (festive: boolean) =>
    festive
      ? "linear-gradient(90deg, rgba(200,40,60,0.35), rgba(135,153,242,0.35))"
      : "linear-gradient(90deg, rgba(37,50,117,0.3), rgba(69,94,219,0.3))";

  const iconCircle = (feature: (typeof features)[number]) => (
    <Box
      sx={{
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(85,113,255,0.2)",
        transition: "all 0.3s ease",
      }}
    >
      {renderIcon(feature, 24)}
    </Box>
  );

  const renderIcon = (feature: (typeof features)[number], size: number) => (
    <Box
      component="img"
      src={feature.icon}
      alt={feature.title}
      sx={{ width: `${size}px`, height: `${size}px` }}
    />
  );

  return (
    <Box
      id="ourFeatures"
      sx={{
        // Clip sideways: the mobile phone fan peeks past the screen edges.
        overflowX: "clip",
        py: { xs: "70px", md: "96px" },
        px: { xs: "15px", md: "20px" },
      }}
    >
      <Typography
        component="h2"
        sx={{
          position: "relative",
          color: "#ffffff",
          fontSize: { xs: "28px", md: "34px" },
          fontWeight: 600,
          lineHeight: 1.2,
          mb: { xs: "12px", md: "16px" },
          textAlign: "center",
        }}
      >
        {t("features.title")}
      </Typography>

      <Typography
        component="p"
        sx={{
          position: "relative",
          color: "rgba(255,255,255,0.6)",
          fontSize: "16px",
          maxWidth: "820px",
          margin: "0 auto",
          mb: { xs: "50px", md: "100px" },
          textAlign: "center",
        }}
      >
        {t("features.subtitle")}
      </Typography>

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1428px",
          margin: "0 auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: "50px", md: "60px" },
        }}
      >
        {/* Left - Feature list (desktop; mobile shows one card at a time below) */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            width: "547px",
            // Allowed to shrink on small desktops (900–1040px): at a fixed
            // 547px the list + phone overflowed and the page scrolled sideways.
            flexShrink: { xs: 0, md: 1 },
            minWidth: { md: "400px" },
            background: "rgba(37,50,117,0.05)",
            borderRadius: "16px",
            padding: "24px 20px 32px",
            flexDirection: "column",
          }}
        >
          {features.map((feature, index) => {
            const isActive = index === activeFeature;
            const isLast = index === features.length - 1;
            return (
              <Box
                key={index}
                onClick={() => setActiveFeature(index)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  cursor: "pointer",
                  borderRadius: "14px",
                  height: isActive ? "104px" : "56px",
                  padding: "0 14px",
                  mb: isLast ? 0 : isActive ? "40px" : "60px",
                  background: isActive ? activeCardBackground(feature.festive) : "transparent",
                  opacity: isActive ? 1 : 0.4,
                  transition: "all 0.3s ease",
                  "&:hover": { opacity: isActive ? 1 : 0.7 },
                }}
              >
                {iconCircle(feature)}

                <Box>
                  <Typography
                    sx={{
                      color: isActive ? "#ffffff" : "#94a3b8",
                      fontSize: isActive ? "20px" : "17px",
                      fontWeight: isActive ? 600 : 500,
                      transition: "all 0.3s ease",
                    }}
                  >
                    {feature.title}
                  </Typography>
                  {/* The description grows open with the card (56 → 104px)
                      instead of appearing at full size: otherwise, for the
                      0.3s the card is growing, the text overflows below it
                      (very visible in Safari) before settling in the middle. */}
                  <Typography
                    aria-hidden={!isActive}
                    sx={{
                      color: "rgba(255,255,255,0.7)",
                      fontSize: "14px",
                      mt: isActive ? "6px" : 0,
                      maxHeight: isActive ? "60px" : 0,
                      opacity: isActive ? 1 : 0,
                      overflow: "hidden",
                      transition: isActive
                        ? "max-height 0.3s ease, margin-top 0.3s ease, opacity 0.2s ease 0.1s"
                        : "max-height 0.3s ease, margin-top 0.3s ease, opacity 0.1s ease",
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Mobile & tablet: one feature at a time. Its card (icon + title on
            one row, description below) sits above its phone, with arrows +
            dots underneath; swipeable. Every card / phone shares one grid
            cell, so the block is as tall as the longest card and nothing
            jumps when switching; inactive ones shrink and fade out (same
            motion as ExploreBuez on mobile). */}
        <Box
          {...swipe}
          sx={{
            display: { xs: "flex", md: "none" },
            flexDirection: "column",
            alignItems: "center",
            gap: "28px",
            width: "100%",
            maxWidth: "480px",
            touchAction: "pan-y",
          }}
        >
          <Box sx={{ display: "grid", width: "100%" }}>
            {features.map((feature, index) => (
              <Box
                key={index}
                aria-hidden={index !== activeFeature}
                sx={{
                  gridColumn: 1,
                  gridRow: 1,
                  borderRadius: "14px",
                  padding: "16px",
                  textAlign: "left",
                  background: activeCardBackground(feature.festive),
                  ...singleSlotSx(index === activeFeature),
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  {iconCircle(feature)}
                  <Typography sx={{ color: "#ffffff", fontSize: "18px", fontWeight: 600, lineHeight: 1.3 }}>
                    {feature.title}
                  </Typography>
                </Box>
                <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", lineHeight: 1.6, mt: "12px" }}>
                  {feature.description}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "grid", width: "100%" }}>
            {features.map((feature, index) => (
              <Box
                key={index}
                component="img"
                src={feature.image}
                alt={feature.title}
                aria-hidden={index !== activeFeature}
                sx={{
                  gridColumn: 1,
                  gridRow: 1,
                  justifySelf: "center",
                  alignSelf: "center",
                  width: "min(290px, 100vw - 70px)",
                  height: "auto",
                  ...singleSlotSx(index === activeFeature),
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <CarouselArrowButton direction="prev" onClick={prevFeature} label="Previous feature" sx={{ mr: "10px" }} />
            {features.map((_, i) => (
              <Box
                key={i}
                onClick={() => setActiveFeature(i)}
                sx={{
                  width: i === activeFeature ? "12px" : "8px",
                  height: i === activeFeature ? "12px" : "8px",
                  borderRadius: "50%",
                  background: i === activeFeature ? "#ffffff" : "rgba(255, 255, 255, 0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
            <CarouselArrowButton direction="next" onClick={nextFeature} label="Next feature" sx={{ ml: "10px" }} />
          </Box>
        </Box>

        {/* Right - Phone image + floating tooltip (desktop) */}
        <Box
          sx={{
            flex: 1,
            display: { xs: "none", md: "flex" },
            justifyContent: { xs: "center", md: "flex-end" },
            position: "relative",
            pr: { md: "39px" },
          }}
        >
          <Box
            component="img"
            src={features[activeFeature].image}
            alt={features[activeFeature].title}
            sx={{
              width: { xs: "260px", md: "min(376px, 34vw)" },
              height: "auto",
              transition: "all 0.3s ease",
            }}
          />

          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              position: "absolute",
              bottom: "71px",
              right: { lg: "393px" },
              alignItems: "flex-start",
              gap: "16px",
              width: "345px",
              minHeight: "93px",
              background:
                "linear-gradient(154deg, rgba(135,153,242,0.2), rgba(29,37,74,0.2))",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "16px",
            }}
          >
            <Box
              sx={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(85,113,255,0.2)",
              }}
            >
              {renderIcon(features[activeFeature], 24)}
            </Box>
            <Box>
              <Typography
                sx={{ color: "#ffffff", fontSize: "15px", fontWeight: 600 }}
              >
                {features[activeFeature].title}
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "13px",
                  lineHeight: 1.35,
                  mt: "4px",
                }}
              >
                {features[activeFeature].tooltip}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default OurFeatures;
