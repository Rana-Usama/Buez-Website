import React from "react";
// MUI Imports
import { Box, Typography, Grid } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
// Shared
import Snowfall from "../../shared/Snowfall";
import Glow from "../../shared/Glow";
import { PROMO_BAR_HEIGHT } from "../promoBar/PromoBar.component";
// Assets
import HeroPhoneImage from "../../assets/christmas/heroPhoneNew.png";
import FounderBadgeImage from "../../assets/christmas/founderBadge3d.png";
import GiftIcon from "../../assets/christmas/giftIcon.svg";
import TreeIcon from "../../assets/christmas/treeIcon.svg";
// Figma: the white Christmas app icon (same tile as the navbar logo), 4x export.
import HeroPhoneImageDe from "../../assets/de/heroPhone.png";
import { useIsGerman } from "../../shared/useIsGerman";
import StoreButtons from "../../shared/StoreButtons";

const GOLD = "#E8B84A";
const RED = "#C8283C";

const pills = [
  { key: "pill1", dot: "#1F8A5B" },
  { key: "pill2", dot: RED },
  { key: "pill3", dot: GOLD },
];

const floatingCardSx = {
  position: "absolute",
  display: { xs: "none", sm: "flex" },
  alignItems: "center",
  gap: "10px",
  padding: "10px 12px",
  borderRadius: "8px",
  background: "rgba(27, 31, 58, 0.92)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
  backdropFilter: "blur(12px)",
  textAlign: "left",
  zIndex: 2,
} as const;

const iconTileSx = (tint: string) => ({
  width: "30px",
  height: "30px",
  borderRadius: "6px",
  background: tint,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

const HeroSection = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();

  return (
    <Box
      sx={{
        position: "relative",
        // Transparent on purpose (body is #020617) so the page glows show.
        // Clip sideways only: the snow layer reaches up over the promo bar.
        overflowX: "clip",
        pt: { xs: "130px", md: "185px" },
        pb: { xs: "70px", md: "96px" },
        px: { xs: "15px", md: "20px" },
      }}
    >
      {/* Figma Vector 2: big indigo glow in the top-left corner (page y -270,
          the hero starts at y 60 under the promo bar). */}
      <Glow width={1179} height={917} figmaBlur={500} sx={{ top: "-330px", left: "-179px" }} />
      {/* Figma Vector 3: right edge, straddling the hero / What is BUEZ seam
          (starts 26px above the hero's bottom). */}
      <Glow
        width={597}
        height={340}
        sx={{ display: { xs: "none", md: "block" }, bottom: "-314px", right: "-249px" }}
      />

      {/* Figma: the snowfall is the top layer from the very top of the page,
          so flakes drift over the red promo bar and the navbar too. */}
      <Snowfall
        seed={11}
        zIndex={1102}
        sx={{
          top: { xs: `-${PROMO_BAR_HEIGHT.xs}px`, md: `-${PROMO_BAR_HEIGHT.md}px` },
        }}
      />

      <Grid
        container
        alignItems="center"
        flexWrap={{ xs: "wrap", md: "nowrap" }}
        justifyContent={{ xs: "center", md: "space-between" }}
        textAlign={{ xs: "center", md: "left" }}
        sx={{
          maxWidth: "1428px",
          margin: "0 auto",
          width: "100%",
          gap: { xs: "48px", md: "80px" },
          position: "relative",
          zIndex: 1,
        }}
      >
        <Grid xs={12} md={6}>
          <Box
            sx={{
              display: "inline-block",
              background: "rgba(232,184,74,0.2)",
              border: "1px solid rgba(232,184,74,0.4)",
              borderRadius: "31px",
              padding: "4px 12px",
              mb: "24px",
            }}
          >
            <Typography sx={{ color: GOLD, fontSize: "14px", fontWeight: 500 }}>
              {t("promo.label")}
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              color: "#ffffff",
              fontSize: { xs: "38px", sm: "48px", md: "56px", lg: "64px" },
              fontWeight: 600,
              lineHeight: 1.25,
              "& .gold": { color: GOLD },
            }}
          >
            <Trans i18nKey="hero.title" components={{ gold: <span className="gold" /> }} />
          </Typography>

          <Typography
            component="p"
            sx={{
              color: "rgba(255, 255, 255, 0.6)",
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: 1.67,
              mt: "16px",
              maxWidth: "625px",
              mx: { xs: "auto", md: 0 },
            }}
          >
            {t("hero.description")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              mt: "24px",
              maxWidth: "600px",
              justifyContent: { xs: "center", md: "flex-start" },
              mx: { xs: "auto", md: 0 },
            }}
          >
            {pills.map((pill) => (
              <Box
                key={pill.key}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  height: "48px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "24px",
                  padding: "0 16px",
                }}
              >
                <Box
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: pill.dot,
                    flexShrink: 0,
                  }}
                />
                <Typography sx={{ color: "rgba(255,255,255,0.8)", fontSize: "16px" }}>
                  {t(`hero.${pill.key}`)}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Figma "Hero actions" (600:78759): App Store + Google Play. The
              navbar shows the same buttons once these have scrolled out of
              view (Header watches #heroStoreButtons). On narrow phones they
              stack, full width up to 360px. */}
          <StoreButtons
            id="heroStoreButtons"
            variant="hero"
            sx={{ mt: "40px", justifyContent: { xs: "center", md: "flex-start" } }}
          />
        </Grid>

        <Grid
          xs={12}
          md={6}
          sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}
        >
          {/* Phone + floating cards + 3D founder badge, laid out on Figma's 536×689 group */}
          <Box
            sx={{
              position: "relative",
              width: { xs: "300px", sm: "420px", lg: "536px" },
              aspectRatio: "536 / 689",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={isGerman ? HeroPhoneImageDe : HeroPhoneImage}
              alt={t("hero.phoneAlt")}
              fetchPriority="high"
              sx={{ position: "absolute", top: 0, left: 0, width: "90.3%", height: "auto" }}
            />
            <Box
              component="img"
              src={FounderBadgeImage}
              alt={t("hero.founderBadgeAlt")}
              sx={{
                position: "absolute",
                left: "39.7%",
                top: "74%",
                width: "40.9%",
                height: "auto",
                zIndex: 2,
              }}
            />

            {/* Christmas Yearly price card */}
            <Box sx={{ ...floatingCardSx, left: "0.7%", top: "20.2%" }}>
              <Box sx={iconTileSx("rgba(200,40,60,0.25)")}>
                <Box component="img" src={GiftIcon} alt="" sx={{ width: "24px" }} />
              </Box>
              <Box>
                <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>
                  {t("hero.card.title")}
                </Typography>
                <Typography sx={{ color: "#ffffff", fontSize: "16px", fontWeight: 700, lineHeight: 1.4 }}>
                  {t("hero.card.price")}{" "}
                  <Box component="span" sx={{ fontSize: "10px", fontWeight: 400 }}>
                    {t("hero.card.period")}
                  </Box>
                </Typography>
                <Typography sx={{ color: GOLD, fontSize: "10px" }}>
                  {t("hero.card.ends")}
                </Typography>
              </Box>
            </Box>

            {/* Nearby holiday request card */}
            <Box sx={{ ...floatingCardSx, left: "70%", top: "44.7%" }}>
              <Box sx={iconTileSx("rgba(78,182,144,0.18)")}>
                <Box component="img" src={TreeIcon} alt="" sx={{ width: "22px" }} />
              </Box>
              <Box>
                <Typography sx={{ color: "#ffffff", fontSize: "14px", fontWeight: 500, whiteSpace: "nowrap" }}>
                  {t("hero.request.title")}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", whiteSpace: "nowrap" }}>
                  {t("hero.request.meta")}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HeroSection;
