import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { APIS } from "../../../api/endPoints";
import { getAPI } from "../../../api/services";
import moment from "moment";
import { formatDuration } from "../../../Utils/utils";
import { ROUTES } from "../../../router/routes";
import { motion } from "framer-motion";
import { FaFilm } from "react-icons/fa";
import Button from "../../../Components/common/button";

const CategorySkeleton = () => (
  <div className="animate-pulse bg-gray-700 rounded-xl h-[280px] w-full"></div>
);

const LIMIT = 10;

const CategorySlug = () => {
  const { slug } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();
  const observer = useRef();

  const fetchMovies = useCallback(async () => {
    if (!slug || !hasMore || isFetching) return;

    setIsFetching(true);
    try {
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=${LIMIT}&category[]=${slug}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];

      setMovies((prev) => [...prev, ...newMovies]);
      if (newMovies.length < LIMIT) setHasMore(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsFetching(false);
    }
  }, [slug, page, hasMore, isFetching]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const lastMovieRef = useCallback(
    (node) => {
      if (isFetching) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isFetching, hasMore]
  );

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-10 pt-16 md:pt-24">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-6 tracking-wide">
        All Short Films
      </div>

      {/* Empty State */}
      {movies?.length === 0 && !isFetching ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-20 text-center text-gray-400 space-y-6"
        >
          <div className="relative">
            <div className="absolute -inset-2 bg-primary/30 blur-3xl rounded-full"></div>
            <FaFilm className="relative text-6xl text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">
              No Films Found in this Category
            </h2>
            <p className="text-gray-400 mt-2 max-w-md mx-auto">
              We couldn’t find any short films here. Try exploring other
              categories or check back later for new releases.
            </p>
          </div>
          <Button
            variant="primary"
            className="mt-4"
            onClick={() => navigate(ROUTES.HOME)}
          >
            Go Back Home
          </Button>
        </motion.div>
      ) : (
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            {movies?.map((movie, index) => (
              <motion.div
                key={index}
                ref={index === movies.length - 1 ? lastMovieRef : null}
                className="relative rounded-xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                {/* Lazy loaded image */}
                <img
                  src={movie?.banner?.url}
                  alt={movie?.project?.title}
                  loading="lazy"
                  className="w-full h-64 object-cover group-hover:brightness-75 transition-all duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent opacity-80" />

                {/* Movie Info */}
                <div className="absolute bottom-0 p-4 z-10">
                  {movie?.project?.genres?.length > 0 ? (
                    movie?.project?.genres
                      ?.slice(0, 1)
                      ?.map((genre, idx) =>
                        genre?.logo ? (
                          <img
                            key={idx}
                            src={genre.logo}
                            alt={genre.name || `Genre ${idx + 1}`}
                            loading="lazy"
                            className="h-10 w-auto object-contain mb-2"
                          />
                        ) : null
                      )
                  ) : (
                    <p className="text-sm text-white w-fit capitalize px-4 py-1 bg-gray-600 rounded-md">
                      N/A
                    </p>
                  )}
                  <h3 className="text-lg font-semibold truncate">
                    {movie?.project?.title}
                  </h3>
                  <p className="text-xs text-gray-300">
                    {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                    {formatDuration(movie?.project?.duration)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Skeleton Loader */}
      {isFetching && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-6 mt-6">
          {Array.from({ length: 10 }).map((_, idx) => (
            <CategorySkeleton key={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategorySlug;
