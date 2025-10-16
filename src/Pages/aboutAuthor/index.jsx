import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import moment from "moment";
import { formatDuration } from "../../Utils/utils";
import Spinner from "../../Components/common/spinner";
import { useSelector } from "react-redux";
import Button from "../../Components/common/button";
import { ROUTES } from "../../router/routes";

const LIMIT = 10;
const AboutAuthor = () => {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const navigate = useNavigate();
  const [showFullBio, setShowFullBio] = useState(false);
  const bioText = movie?.userId?.bio || "No bio available";
  const MAX_CHARS = 700;
  const { id } = useParams();
  const isLongBio = bioText.length > MAX_CHARS;
  const displayedBio = showFullBio
    ? bioText
    : bioText.slice(0, MAX_CHARS) + (isLongBio ? "..." : "");

  const fetchMovies = useCallback(async () => {
    if (!id || isFetching || !hasMore) return;

    setIsFetching(true);
    try {
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=10&userId=${id}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];
      setMovie(res?.data?.data[0]);

      setMovies((prev) => [...prev, ...newMovies]);

      if (newMovies?.length < LIMIT) setHasMore(false);
    } catch (error) {
      console.error("Error fetching films:", error);
    } finally {
      setIsFetching(false);
    }
  }, [page, id, isFetching, hasMore]);

  useEffect(() => {
    if (id) {
      fetchMovies();
    }
  }, [id]);

  if (isFetching) {
    return (
      <div className="absolute inset-0 flex justify-center items-center bg-black z-30">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary text-white min-h-screen px-4 pt-20 md:px-12 md:pt-32">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="bg-[#1c1c1c] rounded-2xl p-6 w-full max-w-xs text-center shadow-lg">
          <div className="w-24 h-24 mx-auto mb-4">
            <img
              src={
                movie?.userId?.image
                  ? movie?.userId?.image
                  : "/images/profileImage.png"
              }
              alt="Jon Favreau"
              className="w-full h-full rounded-md object-cover"
            />
          </div>
          <h3 className="text-xl font-bold">{movie?.userId?.name}</h3>
          <p className="text-sm text-gray-400">
            {" "}
            Joined {moment(movie?.userId?.createdAt).format("YYYY")}
          </p>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold font-bebas mb-4">
            ABOUT {movie?.userId?.name}
          </h2>
          <p className="text-paragraphColor text-sm leading-relaxed mb-2">
            {displayedBio}
          </p>

          {isLongBio && (
            <button
              onClick={() => setShowFullBio((prev) => !prev)}
              className="text-primary underline text-sm font-medium hover:text-yellow-400 transition-colors"
            >
              {showFullBio ? "Show Less" : "Read More"}
            </button>
          )}
        </div>
      </div>
      <div className="px-4 py-20 bg-black text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
          Short Films by {movie?.userId?.name}
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {movies.map((movie, index) => (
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
                alt={movie?.banner?.name}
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
                  {" "}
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
    </div>
  );
};

export default AboutAuthor;
