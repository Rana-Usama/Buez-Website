import React from "react";
import { Box, SxProps, Theme } from "@mui/material";
import { useTranslation } from "react-i18next";
import AppleStoreIcon from "../assets/applestore.svg";
import GooglePlayIcon from "../assets/googleplay.svg";
import { APP_STORE_URL, PLAY_STORE_URL } from "./storeLinks";

/**
 * Google Play + App Store buttons (Figma "Before/After Scroll", nodes
 * 600:78759 hero and 600:78799 navbar): glass pills with a thin #C9CFEE
 * border, white store icon and a white one-line label.
 *
 * - variant "hero": 10% white fill, 20px apart.
 * - variant "nav": fainter 2% white fill, 16px apart (navbar after scrolling, and the
 *   mobile menu).
 * - compact: round icon-only buttons, for navbars too narrow for the labels.
 * - stacked: one per row at full width.
 * - small: smaller, equal-width pills side by side with the hero's 10%
 *   fill, so they stand out on the dark mobile menu.
 *
 * Figma also has a 30px background blur on these; it is left out on purpose
 * (on this dark background it is barely visible, and blur effects are what
 * made Safari struggle).
 */
type Props = {
  variant: "hero" | "nav";
  compact?: boolean;
  stacked?: boolean;
  small?: boolean;
  /** Hidden buttons stay in the layout (so nothing shifts) but can't be focused or clicked. */
  hidden?: boolean;
  id?: string;
  sx?: SxProps<Theme>;
};

const StoreButtons = ({ variant, compact = false, stacked = false, small = false, hidden = false, id, sx }: Props) => {
  const { t } = useTranslation();
  const stores = [
    {
      label: t("store.googlePlay"),
      aria: `${t("store.getItOn")} ${t("store.googlePlay")}`,
      icon: GooglePlayIcon,
      iconSize: { width: 29, height: 32 },
      href: PLAY_STORE_URL,
    },
    {
      label: t("store.appStore"),
      aria: `${t("store.downloadOnThe")} ${t("store.appStore")}`,
      icon: AppleStoreIcon,
      iconSize: { width: 25, height: 30 },
      href: APP_STORE_URL,
    },
  ];
  const isHero = variant === "hero";

  return (
    <Box
      id={id}
      aria-hidden={hidden || undefined}
      sx={[
        {
          display: "flex",
          flexDirection: stacked ? "column" : "row",
          flexWrap: stacked || small ? "nowrap" : "wrap",
          gap: isHero ? { xs: "14px", sm: "20px" } : stacked ? "12px" : small ? "10px" : "16px",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {stores.map((store) => (
        <Box
          key={store.href}
          component="a"
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={store.aria}
          title={compact ? store.aria : undefined}
          tabIndex={hidden ? -1 : undefined}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: small ? "6px" : "8px",
            flex: small ? "1 1 0" : "0 0 auto",
            height: isHero ? { xs: "56px", sm: "60px" } : small ? "48px" : "60px",
            width: compact ? "60px" : stacked ? "100%" : isHero ? { xs: "100%", sm: "auto" } : "auto",
            maxWidth: isHero ? { xs: "360px", sm: "none" } : "none",
            px: compact ? 0 : small ? "10px" : "24px",
            borderRadius: "999px",
            background: isHero || small ? "rgba(255, 255, 255, 0.10)" : "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(201, 207, 238, 0.20)",
            color: "#F6F8FC",
            fontSize: isHero ? { xs: "16px", sm: "18px" } : small ? "14px" : "18px",
            fontWeight: 500,
            lineHeight: 1.5,
            whiteSpace: "nowrap",
            textDecoration: "none",
            transition: "background-color 0.2s ease",
            "&:hover": { background: isHero || small ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.08)" },
          }}
        >
          <Box
            sx={{
              width: small ? "24px" : "40px",
              height: small ? "24px" : "40px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src={store.icon}
              alt=""
              sx={{
                width: `${store.iconSize.width * (small ? 0.75 : 1)}px`,
                height: `${store.iconSize.height * (small ? 0.75 : 1)}px`,
              }}
            />
          </Box>
          {!compact && store.label}
        </Box>
      ))}
    </Box>
  );
};

export default StoreButtons;
