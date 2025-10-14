import React, { useEffect, useState } from "react";
import PrivateHeroSection from "./Components/privateHeroSection";
import TrendingSection from "../home/components/trendingSection";
import NewReleases from "./Components/newReleases";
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
import { setProfileData } from "../../Store/slices/profileSlice";

const PrivateHome = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const loading = useSelector((state) => state.home.loading);
  const homeData = useSelector((state) => state.home.homeData);

  useEffect(() => {
    const getProfileData = async () => {
      setIsLoading(true);
      try {
        const response = await getAPI(APIS.PROFILE);
        dispatch(setProfileData(response?.data));
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getProfileData();
  }, []);

  useEffect(() => {
    const getData = async () => {
      if (homeData === null) {
        dispatch(setHomeLoading());
      }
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
          {/* <ExploreFilms /> */}
        </>
      )}
    </div>
  );
};

export default PrivateHome;
