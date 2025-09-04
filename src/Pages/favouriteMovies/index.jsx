import React, { useEffect, useState } from "react";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";
import { ROUTES } from "../../router/routes";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import moment from "moment";
import { formatDuration } from "../../Utils/utils";

const Skeleton = () => {
  return (
    <div className="animate-pulse bg-gray-700 rounded-lg h-[280px] w-full"></div>
  );
};

const FavouriteMovies = ({ title }) => {
  const [movies, setMovies] = useState([]);
  const [limit] = useState(10);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const getFavouriteMovies = async () => {
      setIsFetching(true);
      try {
        const url = `${APIS.GET_FAVOURITE_MOVIES}?limit=${limit}&page=0`;
        const res = await getAPI(url);
        setMovies(res?.data || []);
      } catch (error) {
        console.error("Error fetching favourite movies:", error);
      } finally {
        setIsFetching(false);
      }
    };

    getFavouriteMovies();
  }, [limit]);

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        Favourite Films
      </div>

      {movies?.length === 0 && !isFetching ? (
        <p className="text-paragraphColor text-lg mt-10">
          No film found in this category.
        </p>
      ) : (
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            {movies?.map((movie, index) => (
              <motion.div
                key={index}
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                // onClick={() =>
                //   navigate(ROUTES.BROWSE_MOVIES, {
                //     state: { movie: movie?.uploadId },
                //   })
                // }
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                <img
                  src={movie?.uploadId?.poster?.url}
                  alt={movie?.uploadId?.project?.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                <div className="absolute bottom-0 p-4 z-10">
                  {movie?.uploadId?.project?.genres?.length > 0 ? (
                    movie?.uploadId?.project?.genres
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
                    {movie?.uploadId?.project?.title}
                  </h3>
                  <p className="text-xs text-white">
                    {moment(movie?.uploadId?.project?.releaseDate).format(
                      "MMM YYYY"
                    )}{" "}
                    • {formatDuration(movie?.uploadId?.project?.duration)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {isFetching && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-6 mt-4">
          {Array.from({ length: 10 }).map((_, idx) => (
            <Skeleton key={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavouriteMovies;
