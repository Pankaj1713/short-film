import React from "react";
import PrivateHeroSection from "./Components/privateHeroSection";
import TrendingSection from "../home/components/trendingSection";
import NewReleases from "./Components/trendingSection";
import EditorsChoice from "./Components/editorsChoice";
import SponsoredFilms from "./Components/sponsoredFilms";
import BehindTheScenes from "./Components/behindTheScenes";
import BrowseByGenre from "./Components/browseByGenre";
import FestivalSpotlights from "./Components/festivalSpotlights";
import ExploreFilms from "./Components/exploreFilms";

const PrivateHome = () => {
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
