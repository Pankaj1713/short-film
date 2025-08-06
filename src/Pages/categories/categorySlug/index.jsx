import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { APIS } from "../../../api/endPoints";
import { getAPI } from "../../../api/services";
import moment from "moment";
import { formatDuration } from "../../../Utils/utils";
import { ROUTES } from "../../../router/routes";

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
          No movies found in this category.
        </p>
      ) : (
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Movie Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies?.map((movie, index) => {
              const isLast = index === movies?.length - 1;
              return (
                <div
                  key={movie._id || index}
                  ref={isLast ? lastMovieRef : null}
                  className="relative rounded-xl overflow-hidden group shadow-lg cursor-pointer"
                  onClick={() =>
                    navigate(ROUTES.BROWSE_MOVIES, { state: { movie: movie } })
                  }
                >
                  <img
                    src={movie?.banner?.url}
                    alt={movie?.banner?.title}
                    className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <p className="ext-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                      {movie?.project?.genres?.map((g) => g?.name) || "N/A"}
                    </p>
                    <h3 className="text-lg font-bold leading-tight">
                      {movie?.project?.title}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                      {formatDuration(movie?.project?.duration)}
                    </p>
                  </div>
                </div>
              );
            })}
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
