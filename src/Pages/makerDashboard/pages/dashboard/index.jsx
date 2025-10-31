import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { APIS } from "../../../../api/endPoints";
import { getAPI } from "../../../../api/services";
import Spinner from "../../../../Components/common/spinner";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import PublishedMovies from "../publishedMovies";
import Button from "../../../../Components/common/button";
import { formatDuration } from "../../../../Utils/utils";
import { FiInfo } from "react-icons/fi";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import { FaFilm } from "react-icons/fa";

const Dashboard = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadsData, setUploadsData] = useState();
  const [mostViewed, setMostViewed] = useState([]);
  const [leastViewed, setLeastViewed] = useState([]);
  const [draftData, setDraftData] = useState([]);
  const [stripeLoading, setStripeLoading] = useState(false);
  const [openBankModal, setOpenBankModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const [localProfileData, setLocalProfileData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    dashboardData();
  }, []);

  const dashboardData = async () => {
    setLoading(true);
    try {
      const res = await getAPI(APIS.DASHBOARD);
      setData(res?.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getProfileData = async () => {
      setLoader(true);
      try {
        const response = await getAPI(APIS.PROFILE);
        setLocalProfileData(response?.data);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setLoader(false);
      }
    };

    getProfileData();
  }, []);

  useEffect(() => {
    const fetchViewedMovies = async () => {
      setIsLoading(true);
      try {
        const [uploadsRes, mostRes, leastRes, draftRes] = await Promise.all([
          getAPI(`${APIS.GET_UPLOADS}?page=0&limit=10&status=approved`),
          getAPI(
            `${APIS.GET_UPLOADS}?page=0&limit=10&type=mostViewed&status=approved`
          ),
          getAPI(
            `${APIS.GET_UPLOADS}?page=0&limit=10&type=leastViewed&status=approved`
          ),
          getAPI(`${APIS.GET_UPLOADS}?page=0&limit=10&status=draft`),
        ]);

        setUploadsData(uploadsRes?.data || []);
        setMostViewed(mostRes?.data || []);
        setLeastViewed(leastRes?.data || []);
        setDraftData(draftRes?.data || []);
      } catch (error) {
        console.error("Error fetching viewed movies:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchViewedMovies();
  }, []);

  const connectStripe = async () => {
    setStripeLoading(true);
    try {
      const res = await getAPI(APIS.CONNECT_STRIPE);
      localStorage.setItem("bankModalShown", "true");
      window.location.href = res?.data?.url;
    } catch (error) {
      console.error("Connect to Stripe error:", error);
    } finally {
      setStripeLoading(false);
    }
  };

  useEffect(() => {
    if (
      localProfileData &&
      localProfileData?.connectAccountStatus === false &&
      !localStorage.getItem("bankModalShown")
    ) {
      setOpenBankModal(true);
    }
  }, [localProfileData]);

  return (
    <div className="pt-10">
      {loading ? (
        <div className="min-h-screen flex justify-center items-center bg-black text-white">
          <Spinner />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <div className="text-3xl md:text-5xl uppercase font-bebas">
              Dashboard
            </div>
            <div className="flex gap-x-4 items-center">
              <Button
                variant="primary"
                onClick={connectStripe}
                className="flex items-center gap-x-2"
              >
                {stripeLoading ? "Connecting..." : "Payout"}
                <div className="relative group">
                  <FiInfo />
                  <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-64 text-center text-sm text-white bg-gray-800 rounded-md px-3 py-2 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
                    To receive revenue from your films through the Filmmaker
                    Impact Fund, please add your bank details.
                  </span>
                </div>
              </Button>

              <Button
                variant="primary"
                type="button"
                onClick={() => navigate(ROUTES.MOVIE_SUBMISSION)}
              >
                Upload Film
              </Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Films</div>
                <div className="text-3xl md:">{data?.totalMovies ?? "N/A"}</div>
              </div>
            </div>
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Views in minutes</div>
                <div className="text-3xl md:">{data?.minutes ?? "N/A"}</div>
              </div>
            </div>
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Viewers</div>
                <div className="text-3xl md:">{data?.totalViews ?? "N/A"}</div>
              </div>
            </div>
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Earning</div>
                <div className="text-3xl md:">
                  {data?.totalEarning ?? "N/A"}
                </div>
              </div>
            </div>
          </div>

          {data?.movieEarnings?.length > 0 && (
            <div className="bg-black text-white pt-10 rounded-2xl">
              <h2 className="text-3xl md:text-5xl font-bebas mb-8">
                Movie Earnings
              </h2>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b border-borderColor text-gray-400">
                      <th className="py-3 px-4 text-sm font-medium">Title</th>
                      <th className="py-3 px-4 text-sm font-medium text-right">
                        Earning (£)
                      </th>
                      <th className="py-3 px-4 text-sm font-medium text-right">
                        Tips (£)
                      </th>
                      <th className="py-3 px-4 text-sm font-medium text-center">
                        Tip Jar
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.movieEarnings.map((movie, index) => (
                      <motion.tr
                        key={movie.movieId}
                        className={`border-b border-borderColor hover:bg-bgGray transition-all duration-200 ${
                          index % 2 === 0 ? "bg-transparent" : "bg-[#111]"
                        }`}
                        whileHover={{ scale: 1.01 }}
                      >
                        <td className="py-4 px-4 font-semibold">
                          {movie.title}
                        </td>
                        <td className="py-4 px-4 text-right font-semibold text-primary">
                          £{movie.amount.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-right text-green-400">
                          £{movie.tipAmount.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {movie.tipJarIncluded ? (
                            <span className="bg-green-600/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
                              Included
                            </span>
                          ) : (
                            <span className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-xs font-semibold">
                              Excluded
                            </span>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="py-10 bg-black text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
              Most viewed films
            </h2>
            {mostViewed && mostViewed?.length > 0 ? (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                {mostViewed?.map((movie, index) => {
                  return (
                    <motion.div
                      key={index}
                      className="relative rounded-xl overflow-hidden cursor-pointer group"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => navigate(`/browse/${movie._id}`)}
                    >
                      <img
                        src={movie?.banner?.url}
                        alt={movie?.banner?.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                      <div className="absolute bottom-0 p-4 z-10">
                        {movie?.project?.genres?.length > 0 ? (
                          movie?.project?.genres
                            ?.slice(0, 1)
                            ?.map((genre, index) =>
                              genre?.logo ? (
                                <img
                                  key={index}
                                  src={genre.logo}
                                  alt={genre.name || `Genre ${index + 1}`}
                                  className="h-12 w-30 object-contain rounded"
                                />
                              ) : null
                            )
                        ) : (
                          <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                            N/A
                          </p>
                        )}

                        <h3 className="text-lg font-semibold">
                          {movie?.project?.title}
                        </h3>
                        <p className="text-xs text-white">
                          {moment(movie.createdAt).format("YYYY")} •{" "}
                          {formatDuration(movie?.project?.duration) ||
                            "2h 5min"}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-16 bg-bgGray rounded-2xl">
                <FaFilm className="text-5xl text-primary mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-3">
                  No shortfilm Found
                </h3>
                <p className="text-gray-500 max-w-md mb-6">
                  Try uploading your first film or explore new genres to get
                  started.
                </p>
                <Button
                  variant="primary"
                  onClick={() => navigate(ROUTES.CATEGORIES)}
                >
                  Explore All Genres
                </Button>
              </div>
            )}
          </div>

          <PublishedMovies uploadsData={uploadsData} isLoading={isLoading} />

          <div className="py-10 bg-black text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
              Least viewed films
            </h2>
            {leastViewed && leastViewed?.length > 0 ? (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                {leastViewed?.map((movie, index) => (
                  <motion.div
                    key={index}
                    className="relative rounded-xl overflow-hidden cursor-pointer group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => navigate(`/browse/${movie._id}`)}
                  >
                    <img
                      src={movie?.banner?.url}
                      alt={movie?.banner?.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                    <div className="absolute bottom-0 p-4 z-10">
                      {movie?.project?.genres?.length > 0 ? (
                        movie?.project?.genres
                          ?.slice(0, 1)
                          ?.map((genre, index) =>
                            genre?.logo ? (
                              <img
                                key={index}
                                src={genre.logo}
                                alt={genre.name || `Genre ${index + 1}`}
                                className="h-12 w-30 object-contain rounded"
                              />
                            ) : null
                          )
                      ) : (
                        <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                          N/A
                        </p>
                      )}

                      <h3 className="text-lg font-semibold">
                        {movie?.project?.title}
                      </h3>
                      <p className="text-xs text-white">
                        {moment(movie.createdAt).format("YYYY")} •{" "}
                        {formatDuration(movie?.project?.duration) || "2h 5min"}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              // <div className="text-center text-gray-500 text-lg py-10">
              //   No film found.
              // </div>
              <div className="flex flex-col items-center justify-center text-center py-16 bg-bgGray rounded-2xl">
                <FaFilm className="text-5xl text-primary mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-3">
                  No shortfilm Found
                </h3>
                <p className="text-gray-500 max-w-md mb-6">
                  Try uploading your first film or explore new genres to get
                  started.
                </p>
                <Button
                  variant="primary"
                  onClick={() => navigate(ROUTES.CATEGORIES)}
                >
                  Explore All Genres
                </Button>
              </div>
            )}
          </div>

          {draftData?.length > 0 && (
            <div className="py-10 bg-black text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
                draft films
              </h2>
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                {draftData?.map((movie, index) => (
                  <motion.div
                    key={index}
                    className="relative rounded-xl overflow-hidden cursor-pointer group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => {
                      if (movie.steps === 1) {
                        navigate(ROUTES.ADDITIONAL_INFORMATION, {
                          state: movie,
                        });
                      } else if (movie.steps === 2) {
                        navigate(ROUTES.CREDITS_FORM, { state: movie });
                      } else {
                        navigate(ROUTES.WATCH_MOVIES, { state: movie });
                      }
                    }}
                  >
                    <img
                      src={movie?.banner?.url}
                      alt={movie?.banner?.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                    <div className="absolute bottom-0 p-4 z-10">
                      {movie?.project?.genres?.length > 0 ? (
                        movie?.project?.genres
                          ?.slice(0, 1)
                          ?.map((genre, index) =>
                            genre?.logo ? (
                              <img
                                key={index}
                                src={genre.logo}
                                alt={genre.name || `Genre ${index + 1}`}
                                className="h-12 w-30 object-contain rounded"
                              />
                            ) : null
                          )
                      ) : (
                        <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                          N/A
                        </p>
                      )}

                      <h3 className="text-lg font-semibold">
                        {movie?.project?.title}
                      </h3>
                      <p className="text-xs text-white">
                        {moment(movie.createdAt).format("YYYY")} •{" "}
                        {formatDuration(movie?.project?.duration) || "2h 5min"}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      <Dialog open={openBankModal} handler={() => setOpenBankModal(false)}>
        <DialogHeader>Complete Your Bank Details</DialogHeader>
        <DialogBody divider>
          <p>
            To receive revenue from your films through the Filmmaker Impact
            Fund, please add your bank details.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button
            variant="secondary"
            onClick={() => setOpenBankModal(false)}
            className="mr-2"
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={connectStripe}>
            Payout
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};

export default Dashboard;
