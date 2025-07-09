import React, { useEffect, useState } from "react";
import HeroSection from "./components/heroSection";
import TrendingSection from "./components/trendingSection";
import LatestHits from "./components/latestHits";
import ReasonsToJoin from "./components/reasonsToJoin";
import PricingPlans from "./components/pricingPlans";
import ApplyFilm from "./components/applyFilm";

const Home = () => {
  return (
    <div className="bg-secondary ">
      <HeroSection />
      <TrendingSection />
      <LatestHits />
      <ReasonsToJoin />
      <PricingPlans title="Affordable Plans" />
      {/* <ApplyFilm /> */}
    </div>
  );
};

export default Home;
