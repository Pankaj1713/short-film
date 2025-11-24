import React, { useEffect, useState } from "react";
import PrivateHeroSection from "./Components/privateHeroSection";
import TrendingSection from "../home/components/trendingSection";
import NewReleases from "./Components/newReleases";
import EditorsChoice from "./Components/editorsChoice";
import SponsoredFilms from "./Components/sponsoredFilms";
import BehindTheScenes from "./Components/behindTheScenes";
import BrowseByGenre from "./Components/browseByGenre";
import FestivalSpotlights from "./Components/festivalSpotlights";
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
import { Helmet } from "react-helmet-async";

const PrivateHome = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.home.loading);
  const homeData = useSelector((state) => state.home.homeData);

  useEffect(() => {
    const getProfileData = async () => {
      try {
        const response = await getAPI(APIS.PROFILE);
        dispatch(setProfileData(response?.data));
      } catch (error) {
        console.error("Error fetching profile data:", error);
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
          <Helmet>
            <title>The Short Film Show</title>
            <link rel="icon" href="/favicon.ico" type="image/x-icon" />
          </Helmet>
          <PrivateHeroSection />
          <TrendingSection />
          <NewReleases />
          <EditorsChoice />
          <SponsoredFilms />
          <FestivalSpotlights />
          <BehindTheScenes />
          <BrowseByGenre />
        </>
      )}
    </div>
  );
};

export default PrivateHome;
