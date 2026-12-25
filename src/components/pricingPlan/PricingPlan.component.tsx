import React, { useState } from "react";
// MUI Imports
import { Box, Typography, ClickAwayListener, Button } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useTranslation } from "react-i18next";
// Hooks
import { useFounderStats } from "../../hooks/useFounderStats";
// Assets
import CheckIcon from "../../assets/check-icon.svg";
// Flag Assets
import FlagCHF from "../../assets/flag-chf.svg";
import FlagUSD from "../../assets/flag-usd.svg";
import FlagEUR from "../../assets/flag-eur.svg";
import ArrowDownIcon from "../../assets/arrow-down.svg";
// Christmas campaign assets
import PricingSkyImage from "../../assets/christmas/pricingSky.png";
import SnowmanImage from "../../assets/christmas/pricingSnowman.png";
import ChristmasTreeImage from "../../assets/christmas/pricingTree.png";
import TreeIcon from "../../assets/christmas/christmasTree.svg";
// Shared
import Snowfall from "../../shared/Snowfall";
import Glow from "../../shared/Glow";
import { CarouselArrowButton, singleSlotSx, useSwipe } from "../../shared/fanCarousel";
import { useScrollToSection } from "../../shared/useScrollToSection";

const GOLD = "#E8B84A";

const PricingPlan = () => {
  const { t } = useTranslation();
  // Live Founder Phase stats — same Firestore doc the mobile app writes to.
  const { filled, remaining, total, percentFilled } = useFounderStats();
  const [currency, setCurrency] = useState("CHF");
  const [isOpen, setIsOpen] = useState(false);

  // Mobile: the three cards are a swipeable carousel showing one card at a
  // time (Christmas first), with arrows + dots below. lg+ ignores all of
  // this and shows the side-by-side grid.
  const [activeCard, setActiveCard] = useState(1);
  const scrollToSection = useScrollToSection();
  const prevCard = () => setActiveCard((a) => (a + 2) % 3);
  const nextCard = () => setActiveCard((a) => (a + 1) % 3);
  const swipe = useSwipe(prevCard, nextCard);
  // xs only: the shared one-at-a-time change (same as ExploreBuez on
  // mobile); lg+ resets everything for the side-by-side grid.
  const cardFanSx = (index: number, mdZIndex: number | "auto" = "auto") => {
    const slot = singleSlotSx(index === activeCard);
    return {
      justifySelf: { xs: "center", md: "auto" },
      transform: { xs: slot.transform, md: "none" },
      opacity: { xs: slot.opacity, md: 1 },
      visibility: { xs: slot.visibility, md: "visible" },
      zIndex: { xs: slot.zIndex, md: mdZIndex },
      transition: { xs: slot.transition, md: "none" },
    };
  };

  // christmasFirst / christmasAfter: Christmas Yearly first-year and renewal
  // prices. USD/EUR reuse the CHF numbers (only the currency label changes),
  // per the owner, until real USD/EUR prices are confirmed.
  const pricingData: any = {
    CHF: { type: "CHF", intro: "3.90", monthly: "7.90", christmasFirst: "59", christmasAfter: "79", symbol: "CHF" },
    USD: { type: "USD", intro: "4.90", monthly: "9.50", christmasFirst: "59", christmasAfter: "79", symbol: "$" },
    EUR: { type: "EUR", intro: "4.40", monthly: "8.90", christmasFirst: "59", christmasAfter: "79", symbol: "€" },
  };

  const currencies = [
    { code: "CHF", name: "Swiss Franc", icon: FlagCHF },
    { code: "USD", name: "United State Dollar", icon: FlagUSD },
    { code: "EUR", name: "Euro", icon: FlagEUR },
  ];

  const currentPricing = pricingData[currency];
  const symbol =
    currentPricing.type === "CHF" ? "CHF" : currentPricing.symbol;

  const baseFeatures = [
    t("pricing.features.fullAccess"),
    t("pricing.features.postBrowse"),
    t("pricing.features.messaging"),
    t("pricing.features.profile"),
  ];
  const standardFeatures = [...baseFeatures, t("pricing.features.cancel")];

  // Shared pieces -----------------------------------------------------------

  const HeaderBadge = ({
    icon,
    label,
    festive = false,
  }: {
    icon: React.ReactNode;
    label: string;
    festive?: boolean;
  }) => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
        height: "22px",
        px: "10px",
        borderRadius: "11px",
        background: festive ? "rgba(200,40,60,0.25)" : "rgba(69,87,176,0.3)",
        border: festive ? "1px solid rgba(200,40,60,0.6)" : "1px solid rgba(69,87,176,0.2)",
        flexShrink: 0,
      }}
    >
      {icon}
      <Typography
        sx={{
          color: "#ffffff",
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.5px",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </Typography>
    </Box>
  );

  const PricePill = ({ label, gold = false }: { label: string; gold?: boolean }) => (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        height: "22px",
        px: "12px",
        borderRadius: "11px",
        background: gold ? "rgba(232,184,74,0.2)" : "rgba(69,87,176,0.2)",
        border: gold ? "1px solid rgba(232,184,74,0.6)" : "1px solid rgba(69,87,176,0.2)",
      }}
    >
      <Typography
        sx={{ color: gold ? GOLD : "#ffffff", fontSize: "11px", whiteSpace: "nowrap" }}
      >
        {label}
      </Typography>
    </Box>
  );

  const Divider = () => (
    <Box
      sx={{
        width: "100%",
        height: "1px",
        background: "linear-gradient(90deg, #0D1B49 46.63%, #0D4761 100%)",
        mt: "20px",
      }}
    />
  );

  // "First period → after" price strip shared by Christmas Yearly and Standard.
  const PriceTransition = ({
    fromLabel,
    fromPrice,
    toLabel,
    toPrice,
    unit,
  }: {
    fromLabel: string;
    fromPrice: string;
    toLabel: string;
    toPrice: string;
    unit: string;
  }) => {
    const Cell = ({ label, price, highlight }: { label: string; price: string; highlight?: boolean }) => (
      <Box
        sx={{
          flex: 1,
          background: highlight ? "rgba(69,87,176,0.2)" : "rgba(255,255,255,0.05)",
          padding: "12px 4px 14px",
          textAlign: "center",
        }}
      >
        <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "12px" }}>
          {label}
        </Typography>
        <Typography sx={{ color: "#ffffff", fontSize: { xs: "14px", md: "12px", lg: "14px" }, fontWeight: 600, mt: "4px", whiteSpace: "nowrap" }}>
          {symbol} {price}{" "}
          <Box
            component="span"
            sx={{ color: "rgba(255,255,255,0.6)", fontSize: "10px", fontWeight: 400 }}
          >
            {unit}
          </Box>
        </Typography>
      </Box>
    );
    return (
      <Box
        sx={{
          position: "relative",
          display: "flex",
          width: "100%",
          mt: "24px",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Cell label={fromLabel} price={fromPrice} highlight />
        <Cell label={toLabel} price={toPrice} />
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowForwardIcon sx={{ fontSize: "12px", color: "#ffffff" }} />
        </Box>
      </Box>
    );
  };

  const FeatureList = ({ features }: { features: string[] }) => (
    <>
      <Typography
        sx={{
          color: "rgba(255,255,255,0.9)",
          fontSize: "16px",
          fontWeight: 500,
          mt: "28px",
          mb: "18px",
        }}
      >
        {t("pricing.included")}
      </Typography>
      {features.map((feature, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            alignItems: "center",
            mb: "12px",
            gap: "14px",
          }}
        >
          <Box component="img" src={CheckIcon} alt="" sx={{ width: "20px" }} />
          <Typography
            sx={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "14px",
              lineHeight: 1.5,
            }}
          >
            {feature}
          </Typography>
        </Box>
      ))}
    </>
  );

  // From lg up the cards scale with the viewport (Figma: the three cards take
  // ~74% of the 1440 frame; a touch more below that so titles + badges fit) so the snowman + tree keep their margins beside
  // the cards on narrower desktops instead of disappearing behind them.
  const sideCardSx = {
    // 900–1199px: narrower so all three fit (continuous with lg at 1200).
    width: { xs: "100%", md: "min(calc((100vw - 60px) * 0.32), 320px)", lg: "clamp(320px, 25.6vw, 354px)" },
    maxWidth: { xs: "400px", md: "min(calc((100vw - 60px) * 0.32), 320px)", lg: "clamp(320px, 25.6vw, 354px)" },
    minHeight: { md: "575px" },
    // Dark navy base under the white tint (Figma). Radial so it is solid at
    // the top centre and turns slightly see-through towards the bottom and
    // sides, letting the snowbanks / tree show faintly through the edges.
    background:
      "linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.05)), radial-gradient(ellipse 85% 100% at 50% 0%, rgba(10,15,38,0.85) 55%, rgba(10,15,38,0.55) 100%)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
    textAlign: "left",
    padding: { xs: "28px 26px", md: "24px 16px", lg: "28px 26px" },
    display: "flex",
    flexDirection: "column",
  } as const;

  return (
    <Box
      id="pricing"
      sx={{
        // Transparent (body is #020617) so the page glows show; see shared/Glow.
        // Figma: the cards run to the section's bottom edge so the snowbanks,
        // snowman and tree sit level with the bottom of the cards.
        // Below lg the cards fill the width, so the snowman + tree stand in
        // this extra space under the cards instead of beside them.
        pb: { xs: "150px", md: "190px", lg: "0px" },
        pt: { xs: "70px", md: "96px" },
        px: { xs: "15px", md: "20px" },
        textAlign: "center",
        overflowX: "clip", // keep vertical overflow visible for dropdown
        position: "relative",
      }}
    >
      {/* Figma Vector 5: right edge, level with the cards. */}
      <Glow
        width={597}
        height={471}
        sx={{ display: { xs: "none", md: "block" }, top: "330px", right: "-330px" }}
      />
      {/* Christmas backdrop: snowbanks along the bottom, snowmen + tree in the
          lower corners (wide screens only — they'd sit behind the cards
          otherwise), and falling snow over everything except the cards. */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {/* Navy shadow the snow melts into; reaches solid rgb(22,28,72) at the
            section edge, which is exactly where ExploreBuez's top fade starts. */}
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: { xs: "30px", md: "110px" },
            background:
              "linear-gradient(to bottom, rgba(22,28,72,0) 0%, rgba(22,28,72,0.7) 55%, rgb(22,28,72) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: { xs: "320px", md: "652px" },
            // Bottom edge of the snow fades out (no hard cut) into the shadow above.
            maskImage: {
              xs: "linear-gradient(to bottom, #000 calc(100% - 14px), transparent 100%)",
              md: "linear-gradient(to bottom, #000 calc(100% - 44px), transparent 100%)",
            },
            WebkitMaskImage: {
              xs: "linear-gradient(to bottom, #000 calc(100% - 14px), transparent 100%)",
              md: "linear-gradient(to bottom, #000 calc(100% - 44px), transparent 100%)",
            },
            backgroundImage: `url("${PricingSkyImage}")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center bottom",
            // Scale with the viewport (not crop): below 1440px a cropped image
            // pushed the tall outer banks in under the cards and washed them out.
            // Phones: 180% wide so the side banks stay in view (auto-height
            // cropped them away, leaving only a plain white strip).
            backgroundSize: { xs: "180% auto", md: "100% auto" },
          }}
        />
        {/* Snowman + tree peek in from the lower corners (Figma, 1440 frame:
            snowman 400px at x=-186, tree 446px at right -212). Below 1440px
            they shrink in proportion to the viewport, like the snowbanks, so
            they keep to the margins beside the cards. Below lg (phones,
            tablets, small laptops) they are fixed sizes standing in the extra
            bottom padding under the stacked / full-width cards. */}
        <Box
          component="img"
          src={SnowmanImage}
          alt=""
          sx={{
            position: "absolute",
            left: { xs: "-50px", md: "-70px", lg: "max(-12.92vw, -186px)" },
            bottom: { xs: "12px", md: "16px", lg: "calc(16px + min(1.25vw, 18px))" },
            width: { xs: "170px", md: "250px", lg: "min(27.78vw, 400px)" },
            height: "auto",
          }}
        />
        <Box
          component="img"
          src={ChristmasTreeImage}
          alt=""
          sx={{
            position: "absolute",
            right: { xs: "-55px", md: "-80px", lg: "max(-14.72vw, -212px)" },
            bottom: { xs: "4px", md: "6px", lg: "16px" },
            width: { xs: "185px", md: "270px", lg: "min(30.97vw, 446px)" },
            height: "auto",
          }}
        />
        {/* Figma: a gentle, sparse, dim snowfall that starts below the subtitle. */}
        <Snowfall
          seed={23}
          density={0.45}
          sizeScale={0.85}
          color="rgba(255,255,255,0.6)"
          sx={{ top: { xs: "200px", md: "190px" } }}
        />
      </Box>

      <Typography
        component="h2"
        sx={{
          color: "#ffffff",
          fontSize: { xs: "28px", md: "34px" },
          fontWeight: 600,
          lineHeight: 1.2,
          mb: { xs: "12px", md: "16px" },
          position: "relative",
        }}
      >
        {t("pricing.title")}
      </Typography>

      <Typography
        component="p"
        sx={{
          color: "rgba(255,255,255,0.6)",
          fontSize: "16px",
          maxWidth: "900px",
          margin: "0 auto",
          mb: "30px",
          position: "relative",
        }}
      >
        {t("pricing.subtitle")}
      </Typography>

      {/* Currency Dropdown */}
      <Box
        sx={{
          position: "relative",
          width: "fit-content",
          margin: "0 auto 50px auto",
          zIndex: 10,
        }}
      >
        <ClickAwayListener onClickAway={() => setIsOpen(false)}>
          <Box>
            <Box
              onClick={() => setIsOpen(!isOpen)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 10px",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "20px",
                cursor: "pointer",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "rgba(255, 255, 255, 0.15)",
                },
              }}
            >
              <Box
                component="img"
                src={currencies.find((c) => c.code === currency)?.icon}
                alt={currency}
                sx={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
              <Typography sx={{ color: "white", fontWeight: 500 }}>
                {currency}
              </Typography>
              <Box
                sx={{
                  // flex (not block) so the inline img has no baseline gap
                  // and stays vertically centred with the label.
                  display: "flex",
                  alignItems: "center",
                  color: "white",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              >
                <Box component="img" src={ArrowDownIcon} alt="" sx={{ display: "block" }} />
              </Box>
            </Box>

            {isOpen && (
              <Box
                sx={{
                  position: "absolute",
                  top: "120%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "145px",
                  backdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  padding: "8px",
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
                  zIndex: 20,
                }}
              >
                {currencies.map((curr) => (
                  <Box
                    key={curr.code}
                    onClick={() => {
                      setCurrency(curr.code);
                      setIsOpen(false);
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "2px 8px",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      marginBottom: "10px",
                      background:
                        currency === curr.code
                          ? "rgba(255, 255, 255, 0.1)"
                          : "transparent",
                      "&:hover": {
                        background: "rgba(255, 255, 255, 0.05)",
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={curr.icon}
                      alt={curr.code}
                      sx={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                    <Box sx={{ textAlign: "left" }}>
                      <Typography
                        sx={{
                          color: "white",
                          fontSize: "16px",
                          fontWeight: 500,
                        }}
                      >
                        {curr.code}
                      </Typography>
                      <Typography
                        sx={{
                          color: "rgba(255, 255, 255, 0.5)",
                          fontSize: "8px",
                        }}
                      >
                        {curr.name}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </ClickAwayListener>
      </Box>

      {/* Pricing Cards */}
      {/* lg+: a 3-column grid. Both side cards sit in the middle row and
          stretch to the taller one, so they are always the same height
          whatever the language / width. The Christmas card spans all three
          rows and stretches across them; the outer rows are at least 20px,
          so it is always at least 20px taller than the side cards at the top
          and bottom (the 1fr rows absorb any extra so the sides don't grow). */}
      {/* xs: one grid cell holding all three cards (fan carousel), so the
          cell is as tall as the tallest card and side cards stretch to it. */}
      <Box
        {...swipe}
        sx={{
          display: "grid",
          touchAction: { xs: "pan-y", md: "auto" },
          gridTemplateColumns: { xs: "100%", md: "auto auto auto" },
          gridTemplateRows: { xs: "auto", md: "minmax(20px, 1fr) auto minmax(20px, 1fr)" },
          maxWidth: "1080px",
          margin: "0 auto",
          justifyContent: "center",
          alignItems: "center",
          gap: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Card 1 — Founder Phase */}
        {/* Side by side (lg+), only the outer corners are rounded; the edge that meets the middle card is square. */}
        <Box
          onClick={() => setActiveCard(0)}
          sx={{
            ...sideCardSx,
            borderRadius: { xs: "16px", md: "16px 0 0 16px" },
            gridColumn: { xs: 1, md: 1 },
            gridRow: { xs: 1, md: 2 },
            alignSelf: "stretch",
            ...cardFanSx(0),
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <Typography
              sx={{ color: "#ffffff", fontSize: "18px", fontWeight: 600 }}
            >
              {t("pricing.plus.name")}
            </Typography>
            <HeaderBadge
              icon={
                <WorkspacePremiumIcon
                  sx={{ fontSize: "12px", color: "#ffffff" }}
                />
              }
              label={t("pricing.plus.badge")}
            />
          </Box>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "13px",
              mt: "6px",
            }}
          >
            {t("pricing.plus.subtitle")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              mt: "28px",
            }}
          >
            <Typography
              sx={{ color: "#ffffff", fontSize: { xs: "36px", md: "28px", lg: "36px" }, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap" }}
            >
              {symbol} 0
            </Typography>
            <PricePill label={t("pricing.plus.priceBadge")} />
          </Box>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "13px",
              mt: "10px",
            }}
          >
            {t("pricing.plus.note")}
          </Typography>

          <Divider />

          {/* Spots claimed widget */}
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              width: "100%",
              height: "84px",
              mt: "24px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.05)",
              padding: "14px 18px",
              "&::after": {
                content: '""',
                position: "absolute",
                top: "-40px",
                right: "-40px",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "#4557B0",
                filter: "blur(25px)",
                pointerEvents: "none",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Box
                sx={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <PeopleAltOutlinedIcon
                  sx={{ fontSize: "15px", color: "#F4FFF4" }}
                />
              </Box>
              <Box>
                <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                  <Typography
                    sx={{ color: "#ffffff", fontSize: "16px", fontWeight: 600, lineHeight: 1.2 }}
                  >
                    {filled}
                  </Typography>
                  <Typography
                    sx={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}
                  >
                    /{total}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "11px",
                    lineHeight: 1.2,
                  }}
                >
                  {t("pricing.plus.spotsClaimed")}
                </Typography>
              </Box>
              <Box sx={{ ml: "auto", position: "relative" }}>
                <PricePill gold label={t("pricing.plus.spotsLeft", { remaining })} />
              </Box>
            </Box>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "6px",
                borderRadius: "3px",
                background: "rgba(255,255,255,0.05)",
                mt: "12px",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: `${percentFilled}%`,
                  height: "6px",
                  borderRadius: "3px",
                  background: GOLD,
                }}
              />
            </Box>
          </Box>

          <FeatureList features={baseFeatures} />

          <Typography
            sx={{
              mt: "auto",
              pt: "16px",
              textAlign: "center",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <Box component="span" sx={{ color: "#ffffff", fontWeight: 600 }}>
              {t("pricing.noteLabel")}
            </Box>{" "}
            {t("pricing.plus.footNote")}
          </Typography>
        </Box>

        {/* Card 2 — Christmas Yearly (campaign, highlighted) */}
        <Box
          onClick={() => setActiveCard(1)}
          sx={{
            gridColumn: { xs: 1, md: 2 },
            gridRow: { xs: 1, md: "1 / 4" },
            alignSelf: "stretch",
            width: { xs: "100%", md: "min(calc((100vw - 60px) * 0.34), 336px)", lg: "clamp(336px, 26.6vw, 372px)" },
            maxWidth: { xs: "400px", md: "min(calc((100vw - 60px) * 0.34), 336px)", lg: "clamp(336px, 26.6vw, 372px)" },
            minHeight: { md: "610px" },
            background:
              "linear-gradient(179.97deg, rgba(84, 97, 112, 0.5) 0%, rgba(13, 0, 48, 0.2) 99.97%), radial-gradient(ellipse 85% 100% at 50% 0%, rgba(10,12,38,0.78) 55%, rgba(10,12,38,0.5) 100%)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.15)",
            backdropFilter: "blur(12px)",
            textAlign: "left",
            padding: { xs: "28px 26px", md: "24px 16px", lg: "28px 26px" },
            display: "flex",
            flexDirection: "column",
            position: "relative",
            ...cardFanSx(1, 1),
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <Typography
              sx={{
                color: "#ffffff",
                fontSize: "18px",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {t("pricing.christmas.name")}
            </Typography>
            <HeaderBadge
              festive
              icon={<Box component="img" src={TreeIcon} alt="" sx={{ width: "12px" }} />}
              label={t("pricing.christmas.badge")}
            />
          </Box>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "13px",
              mt: "6px",
            }}
          >
            {t("pricing.christmas.subtitle")}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "baseline", gap: "8px", mt: "24px" }}>
            <Typography
              sx={{ color: "#ffffff", fontSize: { xs: "36px", md: "28px", lg: "36px" }, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap" }}
            >
              {symbol} {currentPricing.christmasFirst}
            </Typography>
            <Typography
              sx={{ color: "rgba(255,255,255,0.6)", fontSize: "14px" }}
            >
              {t("pricing.perYear")}
            </Typography>
          </Box>
          <Box sx={{ mt: "12px" }}>
            <PricePill gold label={t("pricing.christmas.priceBadge")} />
          </Box>

          <Divider />

          <PriceTransition
            fromLabel={t("pricing.christmas.firstYear")}
            fromPrice={currentPricing.christmasFirst}
            toLabel={t("pricing.christmas.afterYear")}
            toPrice={currentPricing.christmasAfter}
            unit={t("pricing.perYear")}
          />

          <FeatureList features={baseFeatures} />

          {/* Figma: red claim button above the note, same red as the hero CTA.
              The spacer keeps it at the card bottom with at least 24px above. */}
          <Box sx={{ flexGrow: 1, minHeight: "24px" }} />
          <Button
            onClick={() => scrollToSection("#downloadApp")}
            sx={{
              width: "100%",
              minHeight: "48px",
              px: "16px",
              borderRadius: "45px",
              background: "#C8283C",
              color: "#F6F8FC",
              fontSize: { xs: "16px", md: "14px", lg: "16px" },
              fontWeight: 500,
              lineHeight: 1.3,
              textTransform: "none",
              "&:hover": { background: "#B02133" },
            }}
          >
            {t("pricing.christmas.cta")}
          </Button>

          <Typography
            sx={{
              pt: "16px",
              textAlign: "center",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <Box component="span" sx={{ color: "#ffffff", fontWeight: 600 }}>
              {t("pricing.noteLabel")}
            </Box>{" "}
            {t("pricing.christmas.footNote")}
          </Typography>
        </Box>

        {/* Card 3 — Standard Plan */}
        <Box
          onClick={() => setActiveCard(2)}
          sx={{
            ...sideCardSx,
            borderRadius: { xs: "16px", md: "0 16px 16px 0" },
            gridColumn: { xs: 1, md: 3 },
            gridRow: { xs: 1, md: 2 },
            alignSelf: "stretch",
            ...cardFanSx(2),
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <Typography
              sx={{ color: "#ffffff", fontSize: "18px", fontWeight: 600 }}
            >
              {t("pricing.standard.name")}
            </Typography>
            <HeaderBadge
              icon={
                <CreditCardIcon sx={{ fontSize: "12px", color: "#ffffff" }} />
              }
              label={t("pricing.standard.badge")}
            />
          </Box>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "13px",
              mt: "6px",
            }}
          >
            {t("pricing.standard.subtitle")}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "baseline", gap: "8px", mt: "28px" }}>
            <Typography
              sx={{ color: "#ffffff", fontSize: { xs: "36px", md: "28px", lg: "36px" }, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap" }}
            >
              {symbol} {currentPricing.intro}
            </Typography>
            <Typography
              sx={{ color: "rgba(255,255,255,0.6)", fontSize: "14px" }}
            >
              {t("pricing.perMonth")}
            </Typography>
          </Box>
          <Box sx={{ mt: "12px" }}>
            <PricePill gold label={t("pricing.standard.priceBadge")} />
          </Box>

          <Divider />

          <PriceTransition
            fromLabel={t("pricing.standard.firstMonths")}
            fromPrice={currentPricing.intro}
            toLabel={t("pricing.standard.afterMonths")}
            toPrice={currentPricing.monthly}
            unit={t("pricing.perMonth")}
          />

          <FeatureList features={standardFeatures} />

          <Box
            sx={{
              mt: "auto",
              pt: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
            }}
          >
            <LockOutlinedIcon
              sx={{ fontSize: "16px", color: "#FFFFFF" }}
            />
            <Typography
              sx={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}
            >
              {t("pricing.standard.footNote")}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Mobile carousel controls: arrows either side of the three dots */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          mt: "24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <CarouselArrowButton direction="prev" onClick={prevCard} label="Previous plan" sx={{ mr: "10px" }} />
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            onClick={() => setActiveCard(i)}
            sx={{
              width: i === activeCard ? "12px" : "8px",
              height: i === activeCard ? "12px" : "8px",
              borderRadius: "50%",
              background: i === activeCard ? "#ffffff" : "rgba(255, 255, 255, 0.3)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
        <CarouselArrowButton direction="next" onClick={nextCard} label="Next plan" sx={{ ml: "10px" }} />
      </Box>
    </Box>
  );
};

export default PricingPlan;
