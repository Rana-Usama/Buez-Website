import React from "react";
// MUI Imports
import { Box, Typography } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
// Shared
import { useScrollToSection } from "../../shared/useScrollToSection";

/** Height the Header offsets itself by while the bar is in view. */
export const PROMO_BAR_HEIGHT = { xs: 56, md: 60 };

const INTER = "'Inter', 'Poppins', sans-serif";

/** Red Christmas-campaign strip above the header (Figma "Refined Version"). */
const PromoBar = () => {
  const { t } = useTranslation();
  const scrollToSection = useScrollToSection();

  return (
    <Box
      sx={{
        background: "#C8283C",
        height: { xs: `${PROMO_BAR_HEIGHT.xs}px`, md: `${PROMO_BAR_HEIGHT.md}px` },
        px: "15px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        position: "relative",
        zIndex: 2,
      }}
    >
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          height: "37px",
          px: "16px",
          borderRadius: "999px",
          background: "rgba(246,248,252,0.1)",
          border: "1px solid rgba(201,207,238,0.2)",
          flexShrink: 0,
        }}
      >
        <Typography
          sx={{ fontFamily: INTER, color: "#ffffff", fontSize: "16px", fontWeight: 600 }}
        >
          {t("promo.label")}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: "16px",
          rowGap: "2px",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: INTER,
            color: "#F6F8FC",
            fontSize: { xs: "13px", md: "16px" },
            "& b": { fontWeight: 700 },
            "& s": { opacity: 0.85 },
          }}
        >
          <Trans
            i18nKey="promo.text"
            components={{ b: <b />, s: <s /> }}
          />
        </Typography>
        <Box
          component="button"
          type="button"
          onClick={() => scrollToSection("#pricing")}
          sx={{
            fontFamily: INTER,
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            color: "#F6F8FC",
            fontSize: { xs: "13px", md: "16px" },
            fontWeight: 700,
            textDecoration: "underline",
            textUnderlineOffset: "3px",
            "&:hover": { color: "#ffffff", opacity: 0.85 },
          }}
        >
          {t("promo.cta")}
        </Box>
      </Box>
    </Box>
  );
};

export default PromoBar;
