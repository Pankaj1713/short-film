import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { APIS } from "../../../api/endPoints";
import { getAPI } from "../../../api/services";
import moment from "moment";
import { formatDuration } from "../../../Utils/utils";
import { ROUTES } from "../../../router/routes";
import { motion } from "framer-motion";

const CategorySkeleton = () => {
  return (
    <div className="animate-pulse bg-gray-700 rounded-lg h-[280px] w-full"></div>
  );
};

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
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=10&category[]=${slug}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];

      setMovies((prev) => [...prev, ...newMovies]);

      if (newMovies?.length < LIMIT) setHasMore(false);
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
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        ALL SHORT FILMS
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
                //   navigate(ROUTES.BROWSE_MOVIES, { state: { movie: movie } })
                // }
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                <img
                  src={movie?.banner?.url}
                  alt={movie?.project?.title}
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
                    {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                    {formatDuration(movie?.project?.duration)}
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
            <CategorySkeleton key={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategorySlug;
