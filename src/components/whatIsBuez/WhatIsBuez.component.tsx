import React from "react";
// MUI Imports
import { Box, Typography, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
// Assets
import PhoneBackImage from "../../assets/christmas/whatIsPhoneBack.png";
import PhoneFrontImage from "../../assets/christmas/whatIsPhoneFront.png";
import ChristmasTreeIcon from "../../assets/christmas/christmasTree.svg";

import PhoneBackImageDe from "../../assets/de/welcomePhone.png";
import PhoneFrontImageDe from "../../assets/de/managePhone.png";
import { useIsGerman } from "../../shared/useIsGerman";

const WhatIsBuez = () => {
  const { t } = useTranslation();
  const isGerman = useIsGerman();
  return (
    <>
      <Box
        id="about"
        sx={{ height: { xs: "40px", md: "70px" } }}
      ></Box>
      <Box
        sx={{
          // Section spacing is 70 / 96px each side; the #about spacer above
          // (scroll anchor) supplies 40 / 70px of the top.
          pt: { xs: "30px", md: "26px" },
          pb: { xs: "70px", md: "96px" },
          px: { xs: "15px", md: "20px" },
        }}
      >
        <Grid
          container
          // spacing={{ xs: 6, md: 10 }}
          alignItems="center"
          flexWrap={{ xs: "wrap", md: "nowrap" }}
          justifyContent={{ xs: "center", md: "space-between" }}
          textAlign={{ xs: "center", md: "left" }}
          flexDirection={{ xs: "column-reverse", md: "row" }}
          sx={{
            maxWidth: "1428px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <Grid
            xs={12}
            md={6}
            sx={{
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: { xs: "300px", md: "445px" },
                aspectRatio: "445 / 586",
                mx: { xs: "auto", md: 0 },
              }}
            >
              <Box
                component="img"
                src={isGerman ? PhoneBackImageDe : PhoneBackImage}
                alt="BUEZ onboarding — welcome screen"
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "57.1%",
                  height: "auto",
                }}
              />
              <Box
                component="img"
                src={isGerman ? PhoneFrontImageDe : PhoneFrontImage}
                alt="BUEZ onboarding — post what you need help with"
                sx={{
                  position: "absolute",
                  top: "13%",
                  left: "42.9%",
                  width: "57.1%",
                  height: "auto",
                }}
              />
            </Box>
          </Grid>
          <Grid
            xs={12}
            md={6}
            sx={{
              width: { md: "100%", lg: "60%" },
              paddingBottom: { xs: "60px", md: "0" },
            }}
          >
            <Typography
              component="h2"
              sx={{
                color: "#ffffff",
                fontSize: { xs: "26px", md: "34px" },
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              {t("whatIs.title")}
            </Typography>

            <Typography
              component="p"
              sx={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "16px",
                lineHeight: 1.7,
                maxWidth: { md: "750px" },
                mt: { xs: "20px", md: "24px" },
                mx: { xs: "auto", md: 0 },
              }}
            >
              {t("whatIs.description")}
            </Typography>

            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                mt: "24px",
                padding: "10px",
                borderRadius: "8px",
                background: "rgba(232,184,74,0.2)",
                textAlign: "left",
              }}
            >
              <Box
                component="img"
                src={ChristmasTreeIcon}
                alt=""
                sx={{ width: "18px", height: "18px", flexShrink: 0 }}
              />
              <Typography sx={{ color: "#E8B84A", fontSize: "14px" }}>
                {t("whatIs.note")}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default WhatIsBuez;
