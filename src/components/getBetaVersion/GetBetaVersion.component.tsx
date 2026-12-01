import React from "react";
// MUI Imports
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
// Assets
import DownloadPhoneImage from "../../assets/christmas/downloadPhone.png";
import SnowTexture from "../../assets/christmas/snowTexture.png";
import AppleStoreIcon from "../../assets/applestore.svg";
import GooglePlayIcon from "../../assets/googleplay.svg";

const StoreButton = ({ eyebrow, label, icon, iconAlt, iconSx, href }) => (
  <Box
    component={href ? "a" : "button"}
    type={href ? undefined : "button"}
    href={href}
    target={href ? "_blank" : undefined}
    rel={href ? "noopener noreferrer" : undefined}
    sx={{
      display: "flex",
      alignItems: "center",
      gap: "16px",
      width: "222px",
      height: "68px",
      background: "rgba(255,255,255,0.2)",
      border: 0,
      borderRadius: "34px",
      padding: "0 24px",
      cursor: "pointer",
      textAlign: "left",
      textDecoration: "none",
      transition: "background 0.3s ease",
      "&:hover": { background: "rgba(255,255,255,0.28)" },
    }}
  >
    <Box component="img" src={icon} alt={iconAlt} sx={iconSx} />
    <Box>
      <Typography
        sx={{
          color: "rgba(255,255,255,0.6)",
          fontSize: "12px",
          lineHeight: 1.2,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        sx={{
          color: "#ffffff",
          fontSize: "16px",
          fontWeight: 600,
          lineHeight: 1.3,
        }}
      >
        {label}
      </Typography>
    </Box>
  </Box>
);

const GetBetaVersion = () => {
  const { t } = useTranslation();
  const storeButtons = [
    {
      eyebrow: t("store.downloadOnThe"),
      label: t("store.appStore"),
      icon: AppleStoreIcon,
      iconAlt: "Apple",
      iconSx: { width: "28px", height: "30px" },
      href: "https://apps.apple.com/pk/app/buez/id6753902802",
    },
    {
      eyebrow: t("store.getItOn"),
      label: t("store.googlePlay"),
      icon: GooglePlayIcon,
      iconAlt: "Google Play",
      iconSx: { width: "29px", height: "32px" },
      href: "https://play.google.com/store/apps/details?id=com.adamburg.buez",
    },
  ];
  return (
    <>
      <Box
        id="downloadApp"
        sx={{ height: { xs: "40px", md: "70px" }, background: "#020617" }}
      ></Box>
      <Box
        sx={{
          background: "#020617",
          pt: { xs: "55px", md: "88px" },
          pb: { xs: "70px", md: "96px" },
          px: { xs: "15px", md: "20px" },
        }}
      >
        {/* Christmas card: navy panel with a snowflake texture, phone cropped
            by the bottom edge on desktop (Figma "Get your home Christmas-ready"). */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            maxWidth: "1240px",
            margin: "0 auto",
            borderRadius: { xs: "24px", md: "40px" },
            background: "linear-gradient(120deg, #283887 0%, #1A2358 70%)",
            minHeight: { md: "450px" },
            display: "flex",
            alignItems: { xs: "center", md: "flex-start" },
            flexDirection: { xs: "column-reverse", md: "row" },
            gap: { xs: "40px", md: "96px" },
            pt: { xs: "48px", md: "75px" },
            px: { xs: "20px", md: "100px" },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url("${SnowTexture}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.9,
              pointerEvents: "none",
            }}
          />

          <Box
            component="img"
            src={DownloadPhoneImage}
            alt="BUEZ app — payment successful, Merry Christmas"
            sx={{
              position: "relative",
              width: { xs: "min(70vw, 280px)", md: "314px" },
              height: "auto",
              flexShrink: 0,
              // Desktop: let the phone run off the bottom edge of the card.
              mb: { xs: "-120px", md: "-255px" },
            }}
          />

          <Box sx={{ position: "relative", maxWidth: "670px", width: "100%" }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                height: "26px",
                px: "10px",
                borderRadius: "31px",
                background: "rgba(232,184,74,0.2)",
                border: "1px solid rgba(232,184,74,0.4)",
                mb: "16px",
              }}
            >
              <Typography sx={{ color: "#E8B84A", fontSize: "12px", fontWeight: 600 }}>
                {t("download.badge")}
              </Typography>
            </Box>

            <Typography
              component="h2"
              sx={{
                fontFamily: "'Inter', 'Poppins', sans-serif",
                color: "#ffffff",
                fontSize: { xs: "28px", md: "40px" },
                fontWeight: 600,
                lineHeight: 1.3,
              }}
            >
              {t("download.title")}
            </Typography>

            <Typography
              component="p"
              sx={{
                fontFamily: "'Inter', 'Poppins', sans-serif",
                color: "rgba(255,255,255,0.4)",
                fontSize: { xs: "15px", md: "18px" },
                lineHeight: 1.67,
                mt: "10px",
              }}
            >
              {t("download.description")}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: "20px",
                mt: "40px",
                pb: { xs: "8px", md: "75px" },
              }}
            >
              {storeButtons.map((button) => (
                <StoreButton key={button.label} {...button} />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default GetBetaVersion;
