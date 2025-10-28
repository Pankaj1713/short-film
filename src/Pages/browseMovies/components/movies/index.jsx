import Hls from "hls.js";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaCirclePlay } from "react-icons/fa6";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { ROUTES } from "../../../../router/routes";
import { formatDuration } from "../../../../Utils/utils";
import TipJarModal from "../../../../Components/common/modal/tipJarModal";
import { putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { useSelector } from "react-redux";
import { Lock } from "lucide-react";
import { toast } from "react-toastify";

const Movies = ({ movie }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [liked, setLiked] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const profileData = useSelector((state) => state.profile.data);
  const token = useSelector((state) => state.auth.token);

  const toggleModal = () => setOpenModal((prev) => !prev);
  const [showFullBio, setShowFullBio] = useState(false);
  const bioText = movie?.userId?.bio || "No bio available";
  const MAX_CHARS = 700;
  const isLongBio = bioText.length > MAX_CHARS;
  const displayedBio = showFullBio
    ? bioText
    : bioText.slice(0, MAX_CHARS) + (isLongBio ? "..." : "");

  const handleThumbnailClick = (videoUrl, movie) => {
    navigate(`/player/${encodeURIComponent(videoUrl)}`, {
      state: { movie },
    });
  };

  // 🔹 Check localStorage + movie.isSaved
  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("savedMovies")) || [];
    if (movie?._id && (movie?.isSaved || savedMovies.includes(movie._id))) {
      setLiked(true);
    }
  }, [movie]);

  useEffect(() => {
    if (!movie?.trailer?.url) return;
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

  const handleSave = async () => {
    try {
      const movieId = movie?._id;
      if (!movieId) return;

      // If already liked → call remove API / toggle off
      if (liked) {
        await putAPI(`${APIS.SAVE_MOVIE}?_id=${movieId}`);

        // update state + localStorage
        setLiked(false);
        let savedMovies = JSON.parse(localStorage.getItem("savedMovies")) || [];
        savedMovies = savedMovies.filter((id) => id !== movieId);
        localStorage.setItem("savedMovies", JSON.stringify(savedMovies));
      } else {
        // Save movie
        await putAPI(`${APIS.SAVE_MOVIE}?_id=${movieId}`);

        setLiked(true);
        const savedMovies =
          JSON.parse(localStorage.getItem("savedMovies")) || [];
        if (!savedMovies.includes(movieId)) {
          savedMovies.push(movieId);
          localStorage.setItem("savedMovies", JSON.stringify(savedMovies));
        }
      }
    } catch (error) {
      console.error("Error saving/removing film:", error);
    }
  };

  const handleAuthAction = (callback) => {
    if (!token) {
      navigate(ROUTES.LOGIN, {
        state: {
          from: { pathname: location.pathname, search: location.search },
        },
      });
      toast.info("Please login to continue");
    } else {
      callback();
    }
  };

  console.log({ movie });

  return (
    <div className="bg-secondary text-white">
      {/* Banner Section */}
      <div className="relative w-full h-[80vh] sm:h-screen overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={movie?.banner?.url}
            alt="Film Banner"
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

          <div className="flex flex-wrap sm:gap-2 text-sm mt-3 sm:mt-4 opacity-80">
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
              // onClick={() => handleThumbnailClick(movie?.file?.url, movie)}
              onClick={() =>
                handleAuthAction(() =>
                  handleThumbnailClick(movie?.file?.url, movie)
                )
              }
            >
              <FaCirclePlay className="text-lg" /> Watch
            </button>
            {movie?.trailer?.url && (
              <button
                className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md text-sm"
                // onClick={() => handleThumbnailClick(movie?.trailer?.url)}
                onClick={() =>
                  handleAuthAction(() =>
                    handleThumbnailClick(movie?.trailer?.url, movie)
                  )
                }
              >
                Trailer
              </button>
            )}
            {/* <button
              className="px-5 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md text-sm"
              onClick={() => setOpenModal(true)}
            >
              {movie?.tip ? "Tipped! (Tip again?)" : "Tip Jar"}
            </button> */}
            <button
              className={`px-5 py-2 border rounded-md transition text-sm flex items-center gap-2
             ${
               profileData?.subscription?.trial
                 ? "bg-gray-800/70 border-gray-700 text-gray-300 backdrop-blur-sm hover:bg-gray-800"
                 : "bg-white/20 hover:bg-white/30 border-white/30 text-white"
             }
           `}
              onClick={() =>
                handleAuthAction(() => {
                  if (profileData?.subscription?.trial) {
                    toast.info("Please upgrade your plan to continue");
                    navigate(ROUTES.UPGRADE_PLAN);
                  } else {
                    setOpenModal(true);
                  }
                })
              }
              // onClick={() => {
              //   if (profileData?.subscription?.trial) {
              //     navigate(ROUTES.UPGRADE_PLAN);
              //   } else {
              //     setOpenModal(true);
              //   }
              // }}
            >
              {profileData?.subscription?.trial ? (
                <>
                  <Lock size={16} /> Tip Jar
                </>
              ) : movie?.tip ? (
                "Tipped! (Tip again?)"
              ) : (
                "Tip Jar"
              )}
            </button>

            <button
              className="flex items-center justify-center w-[42px] h-[38px] rounded-md bg-white/20 hover:bg-white/30 transition border border-white/30"
              // onClick={handleSave}
              onClick={() => handleAuthAction(handleSave)}
            >
              {liked ? (
                <FaHeart className="text-red-500 text-base" />
              ) : (
                <FaRegHeart className="text-white text-base" />
              )}
            </button>
          </div>
          {/* Info */}
          <div className="mt-5 text-sm flex flex-wrap gap-4">
            <span className="border border-white/30 rounded-md px-2 capitalize">
              {movie?.project?.flag?.length > 0
                ? movie.project.flag.map((f) => f).join(", ")
                : "U / A 16+"}
            </span>
            <span>By {movie?.userId?.name}</span>
            <span>|</span>
            <span>{formatDuration(movie?.project?.duration)}</span>
          </div>

          <p className="mt-4 max-w-lg line-clamp-5 leading-relaxed">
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
              movie?.userId?.image
                ? movie?.userId?.image
                : "/images/profileImage.png"
            }
            alt="Profile"
            className="w-20 h-20 rounded-md object-cover"
          />

          <div className="flex-1">
            <div
              onClick={() =>
                navigate(`${ROUTES.ABOUT_AUTHOR}/${movie?.userId?._id}`)
              }
              className="mb-2 cursor-pointer"
            >
              <h3 className="text-lg font-bold w-fit border-b mb-[1px]">
                {movie?.userId?.name}
              </h3>
            </div>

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
      </div>

      {/* Tip Modal */}
      <TipJarModal
        open={openModal}
        handleOpen={toggleModal}
        userId={
          typeof movie?.userId === "string" ? movie?.userId : movie?.userId?._id
        }
        uploadId={movie?._id}
        movieData={movie}
      />
    </div>
  );
};

export default Movies;
