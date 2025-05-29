import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "../../../../Components/common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import moment from "moment";
import Spinner from "../../../../Components/common/spinner";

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

const PublishedMovies = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [uploadsData, setUploadsData] = useState();
  const navigate = useNavigate();

  useEffect(() => {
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
    dashboardUploadsData();
  }, []);

  const formatDuration = (durationStr) => {
    if (!durationStr) return "N/A";

    const minutes = parseInt(durationStr.replace(/[^\d]/g, ""), 10);
    if (isNaN(minutes)) return "N/A";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}min`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      {/* <div className="py-10 bg-black text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="text-3xl md:text-5xl font-bold font-bebas">
            published movies
          </div>
          <Button
            onClick={() => navigate(ROUTES.UPLOAD_MOVIES)}
            variant="primary"
          >
            Upload Movie
          </Button>
        </div>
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
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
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
      </div> */}
      <div className="py-10 bg-black text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="text-3xl md:text-5xl font-bold font-bebas">
            published movies published movies
          </div>
          <Button
            onClick={() => navigate(ROUTES.MOVIE_SUBMISSION)}
            variant="primary"
          >
            Upload Movie
          </Button>
        </div>
        <div>
          {uploadsData && uploadsData.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {uploadsData.map((movie, index) => (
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
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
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
                      {moment(movie.createdAt).format("YYYY")} •{" "}
                      {formatDuration(movie?.project?.duration) || "2h 5min"}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 text-lg py-10">
              No movies found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublishedMovies;
