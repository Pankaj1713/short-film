import React, { useEffect } from "react";
import HeroSection from "./components/heroSection";
import TrendingSection from "./components/trendingSection";
import LatestHits from "./components/latestHits";
import ReasonsToJoin from "./components/reasonsToJoin";
import PricingPlans from "./components/pricingPlans";
import ApplyFilm from "./components/applyFilm";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";

const Home = () => {
  useEffect(() => {
    const getData = async () => {
      const res = await getAPI(APIS.HOME_LIST);
      console.log({ res });
    };
    getData();
  }, []);

  return (
    <div className="bg-secondary ">
      <HeroSection />
      <TrendingSection />
      <LatestHits />
      <ReasonsToJoin />
      <PricingPlans title="Affordable Plans" />
      <ApplyFilm />
    </div>
  );
};

export default Home;
