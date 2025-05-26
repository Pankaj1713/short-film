import React, { useEffect } from "react";
import PrivateHeroSection from "./Components/privateHeroSection";
import TrendingSection from "../home/components/trendingSection";
import NewReleases from "./Components/trendingSection";
import EditorsChoice from "./Components/editorsChoice";
import SponsoredFilms from "./Components/sponsoredFilms";
import BehindTheScenes from "./Components/behindTheScenes";
import BrowseByGenre from "./Components/browseByGenre";
import FestivalSpotlights from "./Components/festivalSpotlights";
import ExploreFilms from "./Components/exploreFilms";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";

const PrivateHome = () => {
  useEffect(() => {
    const getData = async () => {
      const res = await getAPI(APIS.HOME_LIST);
      console.log({ res });
    };
    getData();
  }, []);
  return (
    <div className="bg-secondary">
      <PrivateHeroSection />
      <TrendingSection />
      <NewReleases />
      <EditorsChoice />
      <SponsoredFilms />
      <FestivalSpotlights />
      <BehindTheScenes />
      <BrowseByGenre />
      <ExploreFilms />
    </div>
  );
};

export default PrivateHome;
