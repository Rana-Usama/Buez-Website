import React from "react";
// MUI Imports
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
// Assets
import DownloadPhoneImage from "../../assets/christmas/downloadPhone.png";
import DownloadPhoneImageDe from "../../assets/de/downloadPhone.png";
import { useIsGerman } from "../../shared/useIsGerman";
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
      gap: "8px",
      width: { xs: "222px", sm: "176px", md: "196px", lg: "222px" },
      height: { xs: "68px", sm: "54px", md: "60px", lg: "68px" },
      background: "rgba(246,248,252,0.2)",
      backdropFilter: "blur(15px)",
      border: 0,
      borderRadius: "34px",
      padding: { xs: "0 24px", sm: "0 14px", md: "0 18px", lg: "0 24px" },
      cursor: "pointer",
      textAlign: "left",
      textDecoration: "none",
      transition: "background 0.3s ease",
      "&:hover": { background: "rgba(246,248,252,0.28)" },
    }}
  >
    <Box
      sx={{
        width: "40px",
        height: "40px",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box component="img" src={icon} alt={iconAlt} sx={iconSx} />
    </Box>
    <Box>
      <Typography
        sx={{
          color: "rgba(201,207,238,0.6)",
          fontSize: { xs: "14px", sm: "11px", md: "12px", lg: "14px" },
          lineHeight: { xs: "21px", sm: "16px", md: "18px", lg: "21px" },
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        sx={{
          color: "#F6F8FC",
          fontSize: { xs: "18px", sm: "15px", md: "16px", lg: "18px" },
          fontWeight: 500,
          lineHeight: { xs: "27px", sm: "22px", md: "24px", lg: "27px" },
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </Typography>
    </Box>
  </Box>
);

const GetBetaVersion = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();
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
        sx={{ height: { xs: "40px", md: "70px" } }}
      ></Box>
      <Box
        sx={{
          // 70 / 96px section spacing, incl. the #downloadApp spacer (40 / 70px).
          pt: { xs: "30px", md: "26px" },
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
            borderRadius: { xs: "24px", sm: "32px", md: "40px" },
            background:
              "linear-gradient(97deg, #253275 0%, #1D275F 35%, #1B255C 50%, #1A2358 70%)",
            minHeight: { sm: "300px", md: "360px", lg: "450px" },
            display: "flex",
            alignItems: { xs: "center", sm: "flex-start" },
            flexDirection: { xs: "column-reverse", sm: "row" },
            // Figma: phone at x=100, 666px text block right-aligned 60px
            // after it. The side padding shrinks with the viewport below
            // 1440 so the 40px title still fits on one line (~1265px wide).
            gap: { xs: "40px", sm: "28px", md: "40px", lg: "60px" },
            pt: { xs: "48px", sm: "40px", md: "50px", lg: "75px" },
            px: { xs: "20px", sm: "28px", md: "40px", lg: "clamp(40px, calc((100vw - 1100px) / 3.4), 100px)" },
            textAlign: { xs: "center", sm: "left" },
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
            src={isGerman ? DownloadPhoneImageDe : DownloadPhoneImage}
            alt="BUEZ app — payment successful, Merry Christmas"
            sx={{
              position: "relative",
              width: { xs: "min(70vw, 280px)", sm: "190px", md: "240px", lg: "314px" },
              height: "auto",
              flexShrink: 0,
              // Desktop: let the phone run off the bottom edge of the card.
              mb: { xs: "-120px", sm: "-30px", md: "-195px", lg: "-255px" },
              // 600–899px the text can be taller than the phone: keep the phone
              // anchored to (and cropped by) the bottom edge.
              alignSelf: { sm: "flex-end", md: "auto" },
            }}
          />

          <Box
            sx={{
              position: "relative",
              maxWidth: "666px",
              width: "100%",
              ml: { sm: "auto" },
              // Figma: the text block is vertically centred in the 450px card.
              alignSelf: { sm: "center" },
              pb: { sm: "40px", md: "50px", lg: "75px" },
            }}
          >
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
                color: "#F6F8FC",
                fontSize: { xs: "28px", sm: "24px", md: "30px", lg: "40px" },
                fontWeight: 600,
                lineHeight: { xs: 1.3, sm: "32px", md: "40px", lg: "52px" },
              }}
            >
              {t("download.title")}
            </Typography>

            <Typography
              component="p"
              sx={{
                color: "rgba(201,207,238,0.6)",
                fontSize: { xs: "15px", sm: "14px", md: "16px", lg: "18px" },
                lineHeight: { xs: 1.67, sm: "22px", md: "26px", lg: "30px" },
                mt: "8px",
              }}
            >
              {t("download.description")}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", sm: "flex-start" },
                gap: { xs: "20px", sm: "12px", md: "14px", lg: "20px" },
                mt: { xs: "40px", sm: "22px", md: "28px", lg: "40px" },
                pb: { xs: "8px", sm: 0 },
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
