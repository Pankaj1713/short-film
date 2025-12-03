import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { APIS } from "../../../../api/endPoints";
import { getAPI } from "../../../../api/services";
import { formatDuration } from "../../../../Utils/utils";
import moment from "moment";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";

export default function NewReleases() {
  const [movies, setMovies] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setIsFetching(true);
        const url = `${APIS.MOVIES_LIST_DATA}?page=0&limit=10`;
        const res = await getAPI(url);
        setMovies(res?.data?.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  if (movies?.length === 0) {
    return null;
  }

  return (
    <div className="px-4 bg-black text-white pt-10 md:pt-14">
      <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
        NEW RELEASES
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {movies?.map((movie, index) => {
          return (
            <motion.div
              key={index}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              // onClick={() =>
              //   navigate(ROUTES.BROWSE_MOVIES, { state: { movie: movie } })
              // }
              onClick={() => navigate(`/browse/${movie._id}`)}
            >
              <img
                src={movie?.banner?.url}
                alt={movie?.project?.title}
                className="w-full h-64 object-cover"
              />
              {/* Top to bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
              {/* Text content */}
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
                  {moment(movie?.project?.completionDate).format("MMM YYYY")} •{" "}
                  {formatDuration(movie?.project?.duration)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
