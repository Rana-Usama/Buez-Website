import React from "react";
// MUI Imports
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Glow from "../../shared/Glow";

const faqKeys = ["what", "founder", "post", "offer", "subscription"];

const FrequentlyAskQuestion = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const faqs = faqKeys.map((key, index) => ({
    id: `panel${index + 1}`,
    question: t(`faq.items.${key}.question`),
    answer: t(`faq.items.${key}.answer`),
  }));

  return (
    <Box
      id="faq"
      sx={{
        // Transparent (body is #020617) so the page glows show; see shared/Glow.
        position: "relative",
        overflowX: "clip",
        pt: { xs: "70px", md: "96px" },
        pb: { xs: "70px", md: "96px" },
        px: { xs: "15px", md: "20px" },
      }}
    >
      {/* Figma Vector 7: right edge, low in the FAQ, bleeding into the
          strip above the footer curve. */}
      <Glow
        width={725}
        height={573}
        sx={{ display: { xs: "none", md: "block" }, top: "340px", right: "-334px" }}
      />
      <Box
        sx={{
          maxWidth: "1428px",
          margin: "0 auto",
          display: "grid",
          // 900–1199px: proportional columns so the questions aren't squeezed.
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.4fr)", lg: "570px 1fr" },
          alignItems: "center",
          columnGap: { md: "56px", lg: "159px" },
        }}
      >
        {/* Left Section - Heading & Description */}
        <Box>
          <Typography
            component="h2"
            sx={{
              color: "#ffffff",
              fontSize: { xs: "28px", md: "34px" },
              fontWeight: 600,
              lineHeight: 1.2,
              mb: { xs: "20px", md: "36px" },
            }}
          >
            {t("faq.title")}
          </Typography>

          <Typography
            component="p"
            sx={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "16px",
              lineHeight: 1.7,
              maxWidth: "485px",
            }}
          >
            {t("faq.subtitle")}
          </Typography>
        </Box>

        {/* Right Section - FAQ Accordion */}
        <Box sx={{ mt: { xs: "50px", md: 0 } }}>
          {faqs.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              sx={{
                background: "transparent",
                border: "none",
                // Figma: 1px divider under every item, #F6F8FC at 10%.
                borderBottom: "1px solid rgba(246, 248, 252, 0.1)",
                borderRadius: "0 !important",
                boxShadow: "none",
                color: "#ffffff",
                "&:before": {
                  display: "none",
                },
                "&.Mui-expanded": {
                  margin: 0,
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  // Figma: chevron when closed, a 16×2 dash when open.
                  expanded === faq.id ? (
                    <Box
                      sx={{
                        width: "16px",
                        height: "2px",
                        borderRadius: "1px",
                        background: "#F6F8FC",
                        mx: "2px",
                      }}
                    />
                  ) : (
                    <ChevronRightIcon
                      sx={{
                        color: "#F6F8FC",
                        fontSize: "20px",
                      }}
                    />
                  )
                }
                sx={{
                  padding: 0,
                  minHeight: { xs: "60px", md: "86px" },
                  "&.Mui-expanded": {
                    minHeight: { xs: "60px", md: "86px" },
                  },
                  // Icon swaps instead of rotating.
                  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
                    transform: "none",
                  },
                  "& .MuiAccordionSummary-expandIconWrapper": {
                    ml: "16px",
                  },
                  "& .MuiAccordionSummary-content": {
                    margin: 0,
                    "&.Mui-expanded": {
                      margin: 0,
                    },
                  },
                }}
              >
                <Typography
                  sx={{
                    color: expanded === faq.id ? "#F6F8FC" : "#F4FFF4",
                    transition: "color 0.2s ease",
                    fontSize: { xs: "16px", md: "18px" },
                    fontWeight: 500,
                    lineHeight: 1.4,
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  padding: { xs: "0 0 22px 0", md: "0 54px 34px 0" },
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: { xs: "15px", md: "18px" },
                    lineHeight: 1.6,
                  }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default FrequentlyAskQuestion;
