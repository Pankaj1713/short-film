import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { APIS } from "../../../../api/endPoints";
import { getAPI } from "../../../../api/services";
import moment from "moment";
import { formatDuration } from "../../../../Utils/utils";
import { useNavigate } from "react-router-dom";

const LIMIT = 10;

export default function RelatedFilms({ selectedMovie }) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();
  const observer = useRef();

  const genres = selectedMovie?.project?.genres;
  const category = genres?.map((genre) => genre?._id);

  const fetchMovies = useCallback(async () => {
    if (!category?.length || isFetching || !hasMore) return;

    setIsFetching(true);
    try {
      const categoryParams = category.map((id) => `category[]=${id}`).join("&");
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=${LIMIT}&${categoryParams}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];
      const filteredMovies = newMovies.filter(
        (m) => m._id !== selectedMovie?._id
      );

      setMovies((prev) => [...prev, ...filteredMovies]);
      if (newMovies?.length < LIMIT) setHasMore(false);
    } catch (error) {
      console.error("Error fetching films:", error);
    } finally {
      setIsFetching(false);
    }
  }, [page, category, isFetching, hasMore]);

  useEffect(() => {
    if (genres) {
      fetchMovies();
    }
  }, [genres]);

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

  if (movies.length === 0 && !isFetching) {
    return null;
  }

  return (
    <div className="px-4 md:px-12 py-8 bg-black text-white">
      <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
        Explore more like this
      </h2>

      {/* 🔹 Skeleton Loading */}
      {isFetching && movies.length === 0 ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden bg-gray-800 animate-pulse"
            >
              <div className="h-64 bg-gray-700 w-full" />
              <div className="p-4 space-y-2">
                <div className="h-6 bg-gray-600 w-3/4 rounded" />
                <div className="h-4 bg-gray-600 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {movies?.map((movie, index) => {
            const isLast = index === movies?.length - 1;
            return (
              <div ref={isLast ? lastMovieRef : null} key={index}>
                <motion.div
                  className="relative rounded-xl overflow-hidden cursor-pointer group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() =>
                    navigate(`/browse/${movie._id}`, {
                      state: { fromRelated: true },
                    })
                  }
                >
                  <img
                    src={movie?.banner?.url}
                    alt={movie?.banner?.title}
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
              </div>
            );
          })}
        </div>
      )}

      {/* Infinite scroll loader */}
      {isFetching && movies.length > 0 && (
        <div className="text-center py-6 text-gray-400">Loading more...</div>
      )}
    </div>
  );
}
