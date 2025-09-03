import React from "react";
import HeroSection from "./components/heroSection";
import TrendingSection from "./components/trendingSection";
import LatestHits from "./components/latestHits";
import ReasonsToJoin from "./components/reasonsToJoin";
import PricingPlans from "./components/pricingPlans";
import Ads from "../../Components/common/Ads";

const Home = () => {
  return (
    <div className="bg-secondary ">
      {/* <Ads slot="8657" /> */}
      <HeroSection />
      <TrendingSection />
      <LatestHits />
      <ReasonsToJoin />
      <PricingPlans title="Affordable Plans" />
    </div>
  );
};

export default Home;
