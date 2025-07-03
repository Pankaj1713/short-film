import { IoArrowBackOutline } from "react-icons/io5";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../router/routes";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import moment from "moment";
import { formatDuration } from "../../Utils/utils";

const LIMIT = 10;
const AboutAuthor = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const observer = useRef();
  const location = useLocation();
  const movie = location?.state?.movie;
  const navigate = useNavigate();

  const userId = movie?.userId?._id;

  const fetchMovies = useCallback(async () => {
    if (!userId || isFetching || !hasMore) return;

    setIsFetching(true);
    try {
      const url = `${APIS.MOVIES_LIST_DATA}?page=${page}&limit=${LIMIT}&userId=${userId}`;
      const res = await getAPI(url);
      const newMovies = res?.data?.data || [];

      setMovies((prev) => [...prev, ...newMovies]);

      if (newMovies.length < LIMIT) setHasMore(false);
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


  return (
    <div className="bg-secondary text-white min-h-screen px-4 pt-20 md:px-12 md:pt-32">
      <button
        className="text-white text-2xl mb-6 md:mb-10"
        onClick={() => navigate(ROUTES.BROWSE_MOVIES)}
      >
        <IoArrowBackOutline />
      </button>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="bg-[#1c1c1c] rounded-2xl p-6 w-full max-w-xs text-center shadow-lg">
          <div className="w-24 h-24 mx-auto mb-4">
            <img
              src="/images/profileImage.png"
              alt="Jon Favreau"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h3 className="text-xl font-bold">
            {movie?.project?.directors?.map((director) => director)}
          </h3>
          <p className="text-sm text-gray-400">Joined on 2020</p>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold font-bebas mb-4">
            ABOUT {movie?.project?.directors?.map((director) => director)}
          </h2>
          <p className="text-paragraphColor text-sm mb-4 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
            maximus fringilla lectus, id finibus metus tempus nec. Curabitur non
            porttitor neque, ac mattis lorem. Fusce at euismod neque, in
            elementum augue. Cras et vehicula nibh. Maecenas nulla metus, luctus
            lacinia quam et, ultricies cursus odio.
          </p>
          <p className="text-paragraphColor text-sm leading-relaxed">
            Aenean sit amet orci imperdiet mi maximus lacinia. Vestibulum id
            malesuada lorem. Nulla quis ullamcorper mi. Donec et arcu mattis,
            convallis lorem eget, rhoncus diam. Praesent id elit augue. Etiam et
            ante leo. Nunc pellentesque, neque et tincidunt dignissim, massa
            nunc gravida eros, ac luctus lectus ex facilisis massa.
          </p>
        </div>
      </div>
      <div className="px-4 py-20 bg-black text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
          Movies by {movie?.project?.directors?.map((director) => director)}
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {movies.map((movie, index) => (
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
                alt={movie?.banner?.name}
                className="w-full h-64 object-cover"
              />
              {/* Top to bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
              {/* Text content */}
              <div className="absolute bottom-0 p-4 z-10">
                <p className="text-sm text-white w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                  {movie?.project?.genres?.length > 0
                    ? movie.project.genres.join(", ")
                    : "N/A"}
                </p>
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
