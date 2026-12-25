// Components
import { Routes, Route, Navigate } from "react-router-dom";
import PromoBar from "./components/promoBar/PromoBar.component";
import Header from "./components/header/Header.component";
import HeroSection from "./components/heroSection/HeroSection.component";
import WhatIsBuez from "./components/whatIsBuez/WhatIsBuez.component";
import HowBuezWorks from "./components/howBuezWorks/HowBuezWorks.component";
import OurFeatures from "./components/ourFeatures/OurFeatures.component";
import WhyChooseBuez from "./components/whyChooseBuez/WhyChooseBuez.component";
import PricingPlan from "./components/pricingPlan/PricingPlan.component";
import ExploreBuez from "./components/exploreBuezInterface/ExploreBuez.component";
import GetBetaVersion from "./components/getBetaVersion/GetBetaVersion.component";
// import ApplyForBetaAccess from "./components/applyForBetaVersion/ApplyForBetaAccess.component";
import FrequentlyAskQuestion from "./components/faq/FrequentlyAskQuestion.component";
import Footer from "./components/footer/Footer.component";
// Styling
import "./App.css";

import ScrollToTop from "./components/ScrollToTop.tsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <PromoBar />
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <WhatIsBuez />
              <HowBuezWorks />
              <OurFeatures />
              <WhyChooseBuez />
              <PricingPlan />
              <ExploreBuez />
              <GetBetaVersion />
              <FrequentlyAskQuestion />
            </>
          }
        />
        {/* Beta form hidden for now: old links go home. To bring it back,
            restore this route and the ApplyForBetaAccess import above. */}
        {/* <Route path="/apply-beta-access" element={<ApplyForBetaAccess />} /> */}
        <Route path="/apply-beta-access" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
