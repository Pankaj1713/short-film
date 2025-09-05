import React, { useEffect, useState } from "react";
import HeroSection from "./components/heroSection";
import TrendingSection from "./components/trendingSection";
import LatestHits from "./components/latestHits";
import ReasonsToJoin from "./components/reasonsToJoin";
import PricingPlans from "./components/pricingPlans";
import Ads from "../../Components/common/Ads";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";
import Spinner from "../../Components/common/spinner";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        const res = await getAPI(APIS.HOME_LIST);
        setMovies(res?.data?.banner || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <Spinner />
      </div>
    );
  }
  return (
    <div className="bg-secondary ">
      {/* <Ads slot="8657" /> */}
      <HeroSection movies={movies} />
      <TrendingSection />
      <LatestHits />
      <ReasonsToJoin />
      <PricingPlans title="Affordable Plans" />
    </div>
  );
};

export default Home;
