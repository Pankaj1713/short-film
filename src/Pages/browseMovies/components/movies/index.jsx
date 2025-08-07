import Hls from "hls.js";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaCirclePlay } from "react-icons/fa6";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { ROUTES } from "../../../../router/routes";
import { formatDuration } from "../../../../Utils/utils";
import TipJarModal from "../../../../Components/common/modal/tipJarModal";
import StripeWrapper from "../../../../Components/stripeWrapper/StripeWrapper";

const Movies = ({ onMovieSelect }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [liked, setLiked] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const location = useLocation();
  const movie = location?.state?.movie;
  const navigate = useNavigate();
  const toggleModal = () => setOpenModal((prev) => !prev);
  const videoRef = useRef(null);

  const handleToggle = () => {
    setLiked((prev) => !prev);
  };

  useEffect(() => {
    if (movie && onMovieSelect) {
      onMovieSelect(movie);
    }
    window.scrollTo(0, 0);
  }, [movie, onMovieSelect]);

  const handleThumbnailClick = (videoUrl, movie) => {
    navigate(`/player/${encodeURIComponent(videoUrl)}`, {
      state: { movie },
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    let hls;

    const timeoutId = setTimeout(() => {
      if (movie?.trailer?.url && video) {
        setShowVideo(true);

        if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(movie.trailer.url);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = movie.trailer.url;
          video.play().catch(() => {});
        }
      }
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      if (hls) hls.destroy();
    };
  }, [movie?.trailer?.url]);

  return (
    <div className="bg-secondary text-white">
      {/* Banner Section */}
      <div className="relative w-full h-screen overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={movie?.banner?.url}
            alt="Movie Banner"
            className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-1000 ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
          />

          {movie?.trailer?.url && (
            <video
              ref={videoRef}
              className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-1000 ${
                showVideo ? "opacity-100" : "opacity-0"
              }`}
              muted
              loop
              playsInline
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </motion.div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex flex-col justify-center px-4 md:px-20 h-screen">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold font-bebas leading-tight drop-shadow-lg">
            {movie?.project?.title}
          </h1>

          <div className="flex flex-wrap gap-2 sm:gap-4 text-sm mt-3 sm:mt-4 opacity-80">
            <span className="capitalize">
              {movie?.project?.genres?.length
                ? movie?.project?.genres.map((g) => g?.name).join(", ")
                : "N/A"}
            </span>
            <span>•</span>
            <span>{moment(movie?.updatedAt).format("YYYY")}</span>
          </div>

          {/* Buttons */}
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-3 sm:gap-4 items-center">
            <button
              className="flex items-center gap-2 px-5 py-2 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition text-sm"
              onClick={() => handleThumbnailClick(movie?.file?.url, movie)}
            >
              <FaCirclePlay className="text-lg" /> Watch
            </button>
            <button
              className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md text-sm"
              onClick={() => handleThumbnailClick(movie?.trailer?.url)}
            >
              Trailer
            </button>
            <button
              className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md text-sm"
              onClick={() => setOpenModal(true)}
            >
              Tip Jar
            </button>
            <button
              className="p-3 rounded-md bg-white/20 hover:bg-white/30 transition border border-white/30"
              onClick={handleToggle}
            >
              {/* <FaRegHeart /> */}
              {liked ? (
                <FaHeart className="text-red-500" />
              ) : (
                <FaRegHeart className="text-white" />
              )}
            </button>
          </div>

          {/* Info */}
          <div className="mt-5 text-sm flex flex-wrap gap-4">
            <span className="border border-white/30 rounded-md px-2 capitalize">
              {movie?.project?.flag || "U / A 16+"}
            </span>
            <span>By {movie?.project?.directors?.map((d) => d.name)}</span>
            <span>|</span>
            <span>{formatDuration(movie?.project?.duration)}</span>
          </div>

          <p className="mt-3 text-sm sm:text-base leading-relaxed max-w-3xl">
            {movie?.project?.synopsis}
          </p>
        </div>
      </div>

      {/* Filmmaker Bio */}
      <div className="py-10 px-6 sm:px-10 md:px-20">
        <h2 className="uppercase text-2xl sm:text-3xl md:text-5xl font-bebas mb-6">
          Meet the Filmmaker
        </h2>

        <div className="bg-bgGray rounded-3xl p-5 sm:p-6 md:p-10 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <img
            src={
              movie?.project?.directors?.find((d) => d?.image)
                ? movie.project.directors.find((d) => d.image).image
                : "images/profileImage.png"
            }
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />

          <div className="flex-1">
            <div
              onClick={() =>
                navigate(ROUTES.ABOUT_AUTHOR, { state: { movie } })
              }
              className="mb-2 cursor-pointer"
            >
              <h3 className="text-lg font-bold w-fit border-b mb-[1px]">
                {movie?.project?.directors?.map((d) => d.name)}
              </h3>
              <p className="text-sm">
                Joined {moment(movie?.userId?.createdAt).format("YYYY")}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-paragraphColor">
              {movie?.project?.directors?.map((d) => d.bio)}
            </p>
          </div>
        </div>
      </div>
      {/* <StripeWrapper> */}
      <TipJarModal
        open={openModal}
        handleOpen={toggleModal}
        userId={
          typeof movie?.userId === "string" ? movie?.userId : movie?.userId?._id
        }
      />
      {/* </StripeWrapper> */}
    </div>
  );
};

export default Movies;
