import React from "react";
// Mui Imports
import { Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { scrollToHash } from "./scrollToHash";
// Icons
import AppleIconImage from "../assets/download-app.svg";

export const GetBetaVersionButton = ({
  label,
  scrollTo,
}: {
  label?: string;
  scrollTo?: string;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const resolvedLabel = label ?? t("cta.getBetaVersion");

  const handleClick = () => {
    if (!scrollTo) {
      navigate("/apply-beta-access");
      return;
    }
    if (location.pathname === "/") {
      setTimeout(() => scrollToHash(scrollTo), 100);
    } else {
      navigate("/", { state: { scrollTo } });
    }
  };

  return (
    <Button
      onClick={handleClick}
      sx={{
        backgroundColor: "#ffffff",
        color: "#020617",
        borderRadius: "50px",
        padding: "8px 20px",
        fontSize: "16px",
        fontWeight: 500,
        textTransform: "none",
        width: { sm: "100%", md: "auto" },
        img: { width: "39px", pr: "10px" },

        transition: "background-color 0.2s ease",
        // Darkens slightly on hover, like the site's other buttons.
        "&:hover": {
          backgroundColor: "#E2E8F0",
          color: "#020617",
        },
      }}
    >
      <img src={AppleIconImage} alt="Apple Icon" />
      {resolvedLabel}
    </Button>
  );
};
