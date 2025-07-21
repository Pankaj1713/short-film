import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FaCirclePlay } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import { formatDuration } from "../../../../Utils/utils";

const Movies = ({ onMovieSelect }) => {
  const location = useLocation();
  const movie = location?.state?.movie;
  const navigate = useNavigate();

  useEffect(() => {
    if (movie && onMovieSelect) {
      onMovieSelect(movie);
    }
  }, [movie, onMovieSelect]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleThumbnailClick = (data, movie) => {
    const selectedVideo = data;
    navigate(`/player/${encodeURIComponent(selectedVideo)}`, {
      state: { movie },
    });
  };

  return (
    <div className=" bg-secondary text-white">
      <div className="relative w-full h-[90vh] overflow-hidden text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={movie?.banner?.url}
            alt="Movie Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">
          <h1 className="text-4xl md:text-6xl font-extrabold font-bebas leading-tight drop-shadow-lg">
            {movie?.project?.title}
          </h1>

          <div className="flex gap-4 text-sm mt-4 opacity-80">
            <span>
              {movie?.project?.genres?.length > 0
                ? movie.project.genres.map((genre) => genre?.name).join(", ")
                : "N/A"}
            </span>
            <span>•</span>
            <span>{moment(movie?.updatedAt).format("YYYY")}</span>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-4 items-center ">
            <button
              className="flex items-center gap-2 px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition"
              onClick={() => handleThumbnailClick(movie?.file?.url, movie)}
            >
              <FaCirclePlay /> Watch
            </button>
            <button
              className="px-6 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md"
              onClick={() => handleThumbnailClick(movie?.trailer?.url)}
            >
              Trailer
            </button>

            <button className="p-3 rounded-md bg-white/20 hover:bg-white/30 transition border border-white/30">
              <FaPlus />
            </button>
          </div>

          {/* Director + Duration */}
          <div className="mt-6 text-sm flex items-center gap-4">
            <span>By {movie?.project?.directors?.map((d) => d)}</span>
            <span>|</span>
            <span>{formatDuration(movie?.project?.duration)}</span>
          </div>
          <p className="mt-4 leading-relaxed">{movie?.project?.synopsis}</p>
        </div>
      </div>
      {/* Filmmaker BIO Section */}
      <div className="py-10 px-10 md:px-20">
        <h2 className="uppercase text-3xl md:text-5xl font-bebas mb-6">
          Meet the Filmmaker
        </h2>

        <div className="bg-bgGray rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-start gap-6">
          <img
            src="images/profileImage.png"
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />

          <div className="flex-1">
            <div
              onClick={() =>
                navigate(ROUTES.ABOUT_AUTHOR, { state: { movie } })
              }
              // to={ROUTES.ABOUT_AUTHOR}
              className="mb-2 cursor-pointer"
            >
              <h3 className="text-lg font-bold w-fit border-b mb-[1px]">
                {movie?.project?.directors?.map((d) => d)}
              </h3>
              <p className="text-sm ">Joined on 2020</p>
            </div>

            <p className="text-sm leading-relaxed text-paragraphColor mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
              maximus fringilla lectus, id finibus metus tempus nec. Curabitur
              non porttitor neque, ac mattis lorem. Fusce at euismod neque, in
              elementum augue. Cras et vehicula nibh. Maecenas nulla metus,
              luctus lacinia quam et, ultricies cursus odio. Nulla tempor
              euismod bibendum. Suspendisse non elementum sem.
            </p>

            <p className="text-sm leading-relaxed text-paragraphColor">
              Aenean sit amet orci imperdiet mi maximus lacinia. Vestibulum id
              malesuada lorem. Nulla quis ullamcorper mi. Donec et arcu mattis,
              convallis lorem eget, rhoncus diam.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movies;
