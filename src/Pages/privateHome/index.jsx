import React, { useEffect, useState } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import {
  setHomeData,
  setHomeError,
  setHomeLoading,
} from "../../Store/slices/homeSlice";
import Spinner from "../../Components/common/spinner";

const PrivateHome = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.home.loading);
  const homeData = useSelector((state) => state.home);

  useEffect(() => {
    const getData = async () => {
      dispatch(setHomeLoading());
      try {
        const res = await getAPI(APIS.HOME_LIST);
        dispatch(setHomeData(res?.data));
      } catch (error) {
        dispatch(setHomeError(error.message || "Something went wrong"));
      }
    };

    getData();
  }, []);
  return (
    <div className="bg-secondary">
      {loading ? (
        <div className="min-h-screen flex justify-center items-center bg-black text-white">
          <Spinner />
        </div>
      ) : (
        <>
          <PrivateHeroSection />
          <TrendingSection />
          <NewReleases />
          <EditorsChoice />
          <SponsoredFilms />
          <FestivalSpotlights />
          <BehindTheScenes />
          <BrowseByGenre />
          <ExploreFilms />
        </>
      )}
    </div>
  );
};

export default PrivateHome;
