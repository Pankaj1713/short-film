import { motion } from "framer-motion";
import { APIS } from "../../../../api/endPoints";
import { getAPI } from "../../../../api/services";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { formatDuration } from "../../../../Utils/utils";
import moment from "moment";

export default function SponsoredFilms() {
  const [movies, setMovies] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setIsFetching(true);
        const url = `${APIS.MOVIES_LIST_DATA}?page=0&limit=10&type=sponsored`;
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
    <>
      {movies?.length > 0 && (
        <div className="bg-black text-white p-6">
          <div className="flex items-center space-x-4 mb-6">
            <h2 className="text-3xl md:text-5xl font-bold font-bebas">
              Promoted Films
            </h2>
            <img
              src="/images/icons/sponsoredFilms.png"
              alt="Sponsored Films"
              width={50}
              height={50}
            />
          </div>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            {movies?.map((movie, index) => (
              <motion.div
                key={index}
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() =>
                  navigate(ROUTES.BROWSE_MOVIES, { state: { movie: movie } })
                }
              >
                <img
                  src={movie?.banner?.url}
                  alt={movie?.banner?.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                <div className="absolute bottom-0 p-4 z-10">
                  {/* {movie?.project?.genres?.length > 0 ? (
                    movie?.project?.genres.map((genre, index) =>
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
                  )} */}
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
                  <h3 className="text-lg font-semibold">{movie.title}</h3>
                  <p className="text-xs text-white">
                    {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                    {formatDuration(movie?.project?.duration)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
