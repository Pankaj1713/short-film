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

  const userId = selectedMovie?.userId?._id;

  const fetchMovies = useCallback(async () => {
    if (!userId || isFetching || !hasMore) return;

    setIsFetching(true);
    try {
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=${LIMIT}&userId=${userId}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];

      setMovies((prev) => [...prev, ...newMovies]);

      if (newMovies?.length < LIMIT) setHasMore(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsFetching(false);
    }
  }, [page, userId, isFetching, hasMore]);

  useEffect(() => {
    if (userId) {
      fetchMovies();
    }
  }, [userId]);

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
  const handleThumbnailClick = (movie) => {
    navigate(`/player/${encodeURIComponent(movie)}`);
  };

  return (
    <div className="px-4 md:px-12 py-8 bg-black text-white">
      <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
        Explore more like this
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {movies?.map((movie, index) => {
          const isLast = index === movies?.length - 1;
          return (
            <div ref={isLast ? lastMovieRef : null} key={index}>
              <motion.div
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  handleThumbnailClick(movie?.file?.url);
                }}
              >
                <img
                  src={movie?.banner?.url}
                  alt={movie?.banner?.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                <div className="absolute bottom-0 p-4 z-10">
                  {/* <p className="text-sm text-white capitalize w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                    {movie?.project?.genres?.length > 0
                      ? movie?.project?.genres
                          .map((genre) => genre?.name)
                          .join(", ")
                      : "N/A"}
                  </p> */}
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
    </div>
  );
}
