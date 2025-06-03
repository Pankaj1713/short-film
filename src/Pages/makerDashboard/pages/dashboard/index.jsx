import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { APIS } from "../../../../api/endPoints";
import { getAPI } from "../../../../api/services";
import Spinner from "../../../../Components/common/spinner";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";

const movies = [
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie1.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie2.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie3.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie4.jpg",
  },
  {
    title: "Jurassic World Dominion",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie5.jpg",
  },
  {
    title: "Tenet",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie6.jpg",
  },
];

const Dashboard = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadsData, setUploadsData] = useState();

  const navigate = useNavigate();

  useEffect(() => {
    dashboardData();
    dashboardUploadsData();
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
  const dashboardUploadsData = async () => {
    setIsLoading(true);
    try {
      const url = `${APIS.GET_UPLOADS}?page=1&limit=10`;
      const res = await getAPI(url);
      setUploadsData(res?.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDuration = (durationStr) => {
    if (!durationStr) return "N/A";

    const minutes = parseInt(durationStr.replace(/[^\d]/g, ""), 10);
    if (isNaN(minutes)) return "N/A";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}min`;
  };

  return (
    <div className="pt-10">
      {isLoading ? (
        <div className="min-h-screen flex justify-center items-center bg-black text-white">
          <Spinner />
        </div>
      ) : (
        <>
          <div className="text-3xl md:text-5xl uppercase font-bebas">
            Dashboard
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Movies</div>
                <div className="text-3xl md:">{data?.totalMovies || "N/A"}</div>
              </div>
            </div>
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Views</div>
                <div className="text-3xl md:">{data?.totalViews || "N/A"}</div>
              </div>
            </div>
            <div className="bg-bgGray p-10 rounded-2xl">
              <div className="flex flex-col items-center">
                <div className="text-2xl">Total Earning</div>
                <div className="text-3xl md:">
                  {data?.totalEarning || "N/A"}
                </div>
              </div>
            </div>
          </div>
          <div className="py-10 bg-black text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
              Most viewed movies
            </h2>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {movies.map((movie, index) => (
                <motion.div
                  key={index}
                  className="relative rounded-xl overflow-hidden cursor-pointer group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />
                  {/* Top to bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                  {/* Text content */}
                  <div className="absolute bottom-0 p-4 z-10">
                    <p className="text-sm text-white w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                      {movie.genre}
                    </p>
                    <h3 className="text-lg font-semibold">{movie.title}</h3>
                    <p className="text-xs text-white">
                      {/* {movie.year} • {movie.duration }  */}
                      2008 • 2h 5min
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="py-10 bg-black text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
              published movies
            </h2>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {uploadsData?.map((movie, index) => {
                return (
                  <motion.div
                    key={index}
                    className="relative rounded-xl overflow-hidden cursor-pointer group"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    onClick={() =>
                      navigate(ROUTES.WATCH_MOVIES, { state: movie })
                    }
                  >
                    <img
                      src={movie?.banner?.url}
                      alt={movie?.banner?.name}
                      className="w-full h-64 object-cover"
                    />
                    {/* Top to bottom gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                    {/* Text content */}
                    <div className="absolute bottom-0 p-4 z-10">
                      <p className="text-sm text-white w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                        {movie?.project?.genres?.length
                          ? movie.project.genres
                              .map((genre) => genre?.name)
                              .join(", ")
                          : "NA"}
                      </p>

                      <h3 className="text-lg font-semibold">{movie.title}</h3>
                      <p className="text-xs text-white">
                        {/* {movie.year} • {movie.duration}  */}
                        {moment(movie.createdAt).format("YYYY")} •{" "}
                        {formatDuration(movie?.project?.duration) || "2h 5min"}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="py-10 bg-black text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
              Least viewed movies
            </h2>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {movies.map((movie, index) => (
                <motion.div
                  key={index}
                  className="relative rounded-xl overflow-hidden cursor-pointer group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />
                  {/* Top to bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                  {/* Text content */}
                  <div className="absolute bottom-0 p-4 z-10">
                    <p className="text-sm text-white w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                      {movie.genre}
                    </p>
                    <h3 className="text-lg font-semibold">{movie.title}</h3>
                    <p className="text-xs text-white">
                      {movie.year} • {movie.duration}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
