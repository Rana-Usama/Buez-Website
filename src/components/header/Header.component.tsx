// MUI Imports
import { Box, AppBar, Toolbar, Typography, Link, IconButton, Drawer, List, ListItem, Menu, MenuItem, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LanguageIcon from "@mui/icons-material/Language";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
// Assets
import BuezLogo from "../../assets/buez.svg";
// Shared Component
import StoreButtons from "../../shared/StoreButtons";
import { scrollToHash } from "../../shared/scrollToHash";
import { switchLanguage, preloadLanguageImages } from "../../shared/switchLanguage";
import { PROMO_BAR_HEIGHT } from "../promoBar/PromoBar.component";

// The promo bar is pinned to the top, so the header always sits a fixed
// distance below it (Figma: bar 60px, header at y=90). Constant on purpose:
// a scroll-driven offset made the navbar visibly shift while scrolling.
const GAP_BELOW_PROMO = 30;

const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "de", label: "Deutsch (CH)", short: "DE" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  // 900–1199px: navbar store buttons are always the round icon-only ones
  const isLgUp = useMediaQuery(theme.breakpoints.up("lg"));
  const promoHeight = isMdUp ? PROMO_BAR_HEIGHT.md : PROMO_BAR_HEIGHT.xs;
  const headerTop = promoHeight + GAP_BELOW_PROMO;

  const currentLang =
    languages.find((l) => l.code === i18n.resolvedLanguage) ?? languages[0];

  // Switching language while the menu is still animating closed re-renders the
  // page mid-transition, and MUI repositions the fading menu to the bottom-right
  // corner for a frame. So the desktop menu closes first and the language is
  // applied once its exit transition has finished (see TransitionProps below).
  const pendingLang = useRef<string | null>(null);

  const otherLang = currentLang.code === "de" ? "en" : "de";

  const changeLanguage = (code: string) => {
    switchLanguage(i18n, code);
    setLangAnchor(null);
  };

  const pickLanguageFromMenu = (code: string) => {
    pendingLang.current = code;
    setLangAnchor(null);
  };

  const applyPendingLanguage = () => {
    if (pendingLang.current) {
      switchLanguage(i18n, pendingLang.current);
      pendingLang.current = null;
    }
  };

  const navItems = [
    // Page order. The mobile menu lists every section; the desktop navbar
    // only the ones marked desktop (Figma).
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.howItWorks"), href: "#howItWorks", desktop: true },
    { label: t("nav.features"), href: "#ourFeatures", desktop: true },
    { label: t("nav.why"), href: "#whyBuez" },
    { label: t("nav.pricing"), href: "#pricing", desktop: true },
    { label: t("nav.explore"), href: "#exploreBuez" },
    { label: t("nav.faq"), href: "#faq", desktop: true },
  ];

  const desktopNavItems = navItems.filter((item) => item.desktop);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Store buttons in the desktop navbar (Figma "After Scroll"): shown once the
  // hero's own store buttons have scrolled up behind the navbar; on pages
  // without a hero they are always shown. Their space opens and closes with
  // them, so the centred links glide left/right to make room.
  const [showNavStores, setShowNavStores] = useState(false);
  useEffect(() => {
    const target = document.getElementById("heroStoreButtons");
    if (!target) {
      setShowNavStores(true);
      return;
    }
    // A position check on scroll rather than an IntersectionObserver: a jump
    // (nav link, Home/End) from below the hero buttons straight past them
    // never "intersects", so an observer would miss it.
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowNavStores(target.getBoundingClientRect().bottom < headerTop + 80);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname, headerTop]);

  // Link of the section currently under the navbar (white). None in the hero
  // or in sections without a navbar link.
  const [activeHref, setActiveHref] = useState<string | null>(null);
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHref(null);
      return;
    }
    const hrefs = ["#howItWorks", "#ourFeatures", "#pricing", "#faq"];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = headerTop + 100; // just below the navbar
      const hit = hrefs.find((href) => {
        const r = document.querySelector(href)?.getBoundingClientRect();
        return r && r.top <= line && r.bottom > line;
      });
      setActiveHref(hit ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname, headerTop]);

  // Full buttons need ~407px; where logo + links + buttons + language don't fit
  // (narrower desktops, longer German links) the navbar uses round icon-only
  // buttons (136px) instead.
  const toolbarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const [compactStores, setCompactStores] = useState(false);
  useLayoutEffect(() => {
    const toolbar = toolbarRef.current;
    if (!toolbar || typeof ResizeObserver === "undefined") return;
    const FULL_STORES = 186 + 16 + 205;
    const MIN_GAP = 32;
    const measure = () => {
      const cs = getComputedStyle(toolbar);
      const inner = toolbar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const used =
        (logoRef.current?.offsetWidth ?? 0) +
        (linksRef.current?.offsetWidth ?? 0) + // includes the language switch
        FULL_STORES + 2 * MIN_GAP;
      setCompactStores(used > inner);
    };
    const ro = new ResizeObserver(measure);
    [toolbar, linksRef.current, langRef.current].forEach((el) => el && ro.observe(el));
    measure();
    return () => ro.disconnect();
  }, []);

  const scrollToSection = (hash: string) => {
    // Small timeout so the layout (and a closing mobile drawer) has settled
    setTimeout(() => scrollToHash(hash), 100);
  };

  useEffect(() => {
    // specific check for state passed from navigation
    if (location.state && location.state.scrollTo && location.pathname === "/") {
      scrollToSection(location.state.scrollTo);
      // Clean up state to avoid re-scrolling on random updates
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Links from the static pages (privacy/, terms/) arrive as `/#pricing` etc.
  // on a full page load. Scroll there once the landing page has laid out,
  // then drop the hash so a refresh starts at the top again.
  useEffect(() => {
    const { hash } = window.location;
    if (location.pathname !== "/" || !hash) return;
    const timer = setTimeout(() => {
      try {
        scrollToHash(hash);
      } catch {
        // not a valid selector — ignore
      }
      window.history.replaceState(window.history.state, "", "/");
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "/") {
      // Home: scroll to the top of the landing page (hero)
      if (location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => window.scrollTo({ top: 0 }), 100);
      }
    } else if (href.startsWith("#")) {
      if (location.pathname === "/") {
        // Already on home page, just scroll
        scrollToSection(href);
      } else {
        // Not on home page, navigate to home and pass content to scroll to
        navigate("/", { state: { scrollTo: href } });
      }
    } else {
      // External link or other route
      navigate(href);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          top: `${headerTop}px`,
          left: 0,
          right: 0,
          zIndex: 1100,
          px: { xs: "15px", md: "20px" },
        }}
      >
        <AppBar
          position="static"
          sx={{
            // Figma: flat white 8% over the page navy at 70% (the navy is
            // invisible over the dark page but keeps the bar readable over
            // bright content), no border or shadow. Figma's 290px blur is kept
            // at 20px (looks the same here, far cheaper in Safari).
            background: "linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)), rgba(2, 6, 23, 0.7)",
            backdropFilter: "blur(20px)",
            boxShadow: "none",
            borderRadius: "51px",
            maxWidth: "1428px",
            margin: "0 auto",
          }}
        >
          <Toolbar
            ref={toolbarRef}
            sx={{
              px: { xs: "20px", md: "40px" },
              // Figma: 50px right padding, 16px once the store buttons are in
              pr: { md: showNavStores ? "16px" : "50px" },
              transition: "padding 0.35s ease",
              py: { xs: "6px", md: "15px" },
              justifyContent: "space-between",
              minHeight: "auto !important",
            }}
          >
            <Box
              ref={logoRef}
              component="a"
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={BuezLogo}
                alt="BUEZ Logo"
                sx={{
                  height: { xs: "45px", md: "60px" },
                }}
              />
            </Box>

            {/* Links centred in the space between the logo and the right group */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                flex: 1,
                justifyContent: "center",
                minWidth: 0,
              }}
            >
            <Box
              ref={linksRef}
              sx={{
                display: "flex",
                // Figma: 40px apart, 30px once the store buttons are in
                gap: showNavStores ? "30px" : "40px",
                alignItems: "center",
                transition: "gap 0.35s ease",
              }}
            >
              {desktopNavItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  underline="none"
                  sx={{
                    // Current section's link and hovered link are white
                    color: activeHref === item.href ? "#F6F8FC" : "#C9CFEE",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: 1.25,
                    whiteSpace: "nowrap",
                    transition: "color 0.1s ease",
                    cursor: "pointer",
                    "&:hover": {
                      color: "#F6F8FC",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}

              {/* Language switch sits in the nav group (Figma) */}
              <Box
                ref={langRef}
                onClick={(e) => {
                  preloadLanguageImages(otherLang);
                  setLangAnchor(e.currentTarget);
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                  color: "#F6F8FC",
                  transition: "color 0.3s ease",
                  "&:hover": { color: "#F6F8FC" },
                }}
              >
                <LanguageIcon sx={{ fontSize: "20px" }} />
                <Typography sx={{ fontSize: "16px", fontWeight: 400 }}>
                  {currentLang.short}
                </Typography>
                <KeyboardArrowDownIcon sx={{ fontSize: "18px" }} />
              </Box>
            </Box>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
              }}
            >
              {/* Opens to the buttons' width when shown, collapses to 0 when hidden. */}
              <Box
                sx={{
                  overflow: "hidden",
                  maxWidth: showNavStores ? (compactStores || !isLgUp ? "140px" : "420px") : 0,
                  transition: showNavStores
                    ? "max-width 0.35s ease"
                    : "max-width 0.35s ease 0.1s",
                }}
              >
                <StoreButtons
                  variant="nav"
                  compact={compactStores || !isLgUp}
                  hidden={!showNavStores}
                  sx={{
                    flexWrap: "nowrap",
                    width: "max-content",
                    opacity: showNavStores ? 1 : 0,
                    pointerEvents: showNavStores ? "auto" : "none",
                    transition: showNavStores ? "opacity 0.25s ease 0.15s" : "opacity 0.15s ease",
                  }}
                />
              </Box>


            </Box>

            <Menu
              anchorEl={langAnchor}
              open={Boolean(langAnchor)}
              onClose={() => setLangAnchor(null)}
              disableScrollLock
              TransitionProps={{ onExited: applyPendingLanguage }}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              slotProps={{
                paper: {
                  sx: {
                    mt: "8px",
                    background: "#0B1020",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    minWidth: "150px",
                  },
                },
              }}
            >
              {languages.map((lang) => (
                <MenuItem
                  key={lang.code}
                  selected={lang.code === currentLang.code}
                  onClick={() => pickLanguageFromMenu(lang.code)}
                  sx={{
                    color: "#ffffff",
                    fontSize: "14px",
                    "&:hover": { background: "rgba(135,153,242,0.12)" },
                    "&.Mui-selected": {
                      background: "rgba(135,153,242,0.16)",
                      "&:hover": { background: "rgba(135,153,242,0.22)" },
                    },
                  }}
                >
                  {lang.label}
                </MenuItem>
              ))}
            </Menu>

            <IconButton
              onClick={() => {
                preloadLanguageImages(otherLang);
                toggleMobileMenu();
              }}
              sx={{
                display: { xs: "block", md: "none" },
                color: "#ffffff",
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </Box>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            // Wide enough for the two store buttons side by side
            width: "min(360px, 92vw)",
            background: "#020617",
            padding: "20px",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <IconButton
            onClick={toggleMobileMenu}
            aria-label="Close menu"
            sx={{
              // Same glass look as the menu's language and store buttons
              color: "#F6F8FC",
              width: "44px",
              height: "44px",
              background: "rgba(255, 255, 255, 0.10)",
              border: "1px solid rgba(201, 207, 238, 0.20)",
              transition: "background-color 0.2s ease",
              "&:hover": { background: "rgba(255, 255, 255, 0.16)" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {navItems.map((item) => (
            <ListItem key={item.label} sx={{ padding: 0 }}>
              <Link
                href={item.href}
                onClick={(e) => {
                  handleNavClick(e, item.href);
                }}
                underline="none"
                sx={{
                  color: "#ffffff",
                  fontSize: "16px",
                  fontWeight: 500,
                  padding: "12px 16px",
                  width: "100%",
                  display: "block",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  "&:hover": {
                    background: "rgba(135, 153, 242, 0.08)",
                    color: "#8799F2",
                  },
                }}
              >
                {item.label}
              </Link>
            </ListItem>
          ))}
        </List>

        <Box
          sx={{
            display: "flex",
            gap: "10px",
            mt: "24px",
            // Same width rule as the store buttons below, so both rows match
            "@media (min-width: 390px)": { px: "16px" },
          }}
        >
          {languages.map((lang) => (
            <Box
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code);
                setMobileMenuOpen(false);
              }}
              sx={{
                // Same glass pill as the store buttons below (48px, 10% white,
                // #C9CFEE border); the current language is a step brighter.
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "48px",
                borderRadius: "999px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
                color: lang.code === currentLang.code ? "#F6F8FC" : "rgba(246,248,252,0.6)",
                background:
                  lang.code === currentLang.code
                    ? "rgba(255,255,255,0.20)"
                    : "rgba(255,255,255,0.10)",
                border: "1px solid rgba(201,207,238,0.20)",
                transition: "background-color 0.2s ease",
                "&:hover": { background: lang.code === currentLang.code ? "rgba(255,255,255,0.20)" : "rgba(255,255,255,0.16)" },
              }}
            >
              {lang.label}
            </Box>
          ))}
        </Box>

        {/* Google Play + App Store, side by side; opening a
            store also closes the menu. */}
        <Box
          sx={{
            mt: "24px", // same space as between the menu links and the language row
            // Same 16px indent as the language row; phones under 390px need
            // the full width for both buttons.
            "@media (min-width: 390px)": { px: "16px" },
          }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <StoreButtons variant="nav" small />
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
