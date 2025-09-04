import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { FaCirclePause, FaCirclePlay } from "react-icons/fa6";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { formatDuration } from "../../../../Utils/utils";

// const sliderVariants = {
//   incoming: (direction) => ({
//     x: direction > 0 ? 200 : -200,
//     scale: 0.9,
//     opacity: 0,
//   }),
//   active: {
//     x: 0,
//     scale: 1,
//     opacity: 1,
//   },
//   exit: (direction) => ({
//     x: direction > 0 ? -200 : 200,
//     scale: 0.9,
//     opacity: 0,
//   }),
// };

const sliderVariants = {
  incoming: () => ({
    scale: 1.2,
    opacity: 0,
  }),
  active: {
    scale: 1,
    opacity: 1,
  },
  exit: () => ({
    scale: 0.95,
    opacity: 0,
  }),
};

const sliderTransition = {
  duration: 1,
  ease: "easeInOut",
};

const PrivateHeroSection = () => {
  const movies = useSelector((state) => state?.home?.homeData?.banner) || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!Array.isArray(movies) || movies?.length === 0) return null;

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex === movies?.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? movies?.length - 1 : prevIndex - 1
    );
  };

  const parseDurationToSeconds = (durationStr) => {
    if (!durationStr) return 0;
    const parts = durationStr.split(":").map(Number);
    if (parts.length === 3) {
      const [h, m, s] = parts;
      return h * 3600 + m * 60 + s;
    } else if (parts.length === 2) {
      const [m, s] = parts;
      return m * 60 + s;
    }
    return 0;
  };

  const item = movies[currentIndex];

  const totalDuration = parseDurationToSeconds(item?.project?.duration);
  const minutesCovered = (Number(item?.minutesCovered) || 0) * 60;

  const remainingTimeSecs = totalDuration - minutesCovered;

  // Progress in %
  const progress =
    totalDuration > 0 ? (minutesCovered / totalDuration) * 100 : 0;

  const formattedTotalDuration = formatDuration(movies[0]?.project.duration);
  const formattedRemainingTime = formatDuration(
    new Date(remainingTimeSecs * 1000).toISOString().substr(11, 8)
  );

  return (
    <div className="relative w-full  h-[80vh] sm:h-screen overflow-hidden">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          initial="incoming"
          animate="active"
          exit="exit"
          variants={sliderVariants}
          transition={sliderTransition}
          className="absolute inset-0"
        >
          <img
            src={item.banner?.url || ""}
            alt="Film Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" />
        </motion.div>
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute inset-0 flex flex-col justify-center text-white px-4 md:px-10 z-10"
      >
        <h1 className="md:text-[56px] text-3xl font-bold font-bebas">
          {item.project?.title || ""}
        </h1>
        <div className="flex items-center gap-2 mt-2 text-sm">
          {/* Year */}
          {item.project?.completionDate && (
            <>
              <span>{new Date(item.project.completionDate).getFullYear()}</span>
              <span>|</span>
            </>
          )}
          {/* Directors */}
          {item.project?.directors && item.project.directors.length > 0 && (
            <>
              <span>
                {item?.project?.directors?.map((d) => d.name).join(", ")}
              </span>
              <span>|</span>
            </>
          )}
          {/* Duration */}
          {item?.project?.duration && (
            <span>{formatDuration(item.project.duration)}</span>
          )}
          {/* Stars */}
          <span className="flex items-center gap-1">
            {[...Array(5)]?.map((_, i) => {
              const ratingRaw = item?.project?.rating ?? 0;
              const rating =
                typeof ratingRaw === "string" || typeof ratingRaw === "number"
                  ? Number(ratingRaw) / 2
                  : 0;

              if (i + 1 <= Math.floor(rating)) {
                return <FaStar key={i} className="text-primary" />;
              } else if (i + 1 === Math.floor(rating) + 1 && rating % 1 !== 0) {
                return <FaStarHalfAlt key={i} className="text-primary" />;
              } else {
                return <FaStar key={i} className="text-gray-500" />;
              }
            })}
          </span>
        </div>
        <p className="mt-4 max-w-lg line-clamp-5 leading-relaxed">
          {item.project?.synopsis || ""}
        </p>

        {minutesCovered > 0 && (
          <div className="mt-4 w-full max-w-md flex items-center gap-2">
            <div className="w-full h-2 bg-gray-700 rounded-full relative min-w-0">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="text-sm flex-shrink-0">
              {formattedRemainingTime} remaining
            </div>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mt-6 px-6 py-3 bg-primary text-white font-semibold rounded-lg w-1/2 flex items-center justify-center gap-2"
          // onClick={() =>
          //   navigate(ROUTES.BROWSE_MOVIES, { state: { movie: item } })
          // }
          onClick={() => navigate(`/browse/${item._id}`)}
        >
          {minutesCovered > 0 ? <FaCirclePause /> : <FaCirclePlay />}
          {minutesCovered ? "Resume" : "Watch"}
        </motion.button>
      </motion.div>

      <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

      {movies?.length > 1 && (
        <div className="absolute inset-x-0 bottom-10 flex justify-between items-center px-10 text-white z-20">
          <button
            className="p-3 bg-white rounded-full text-secondary cursor-pointer hover:scale-110 transition duration-300 shadow-lg"
            onClick={handlePrev}
          >
            <MdKeyboardArrowLeft size={24} />
          </button>
          <button
            className="p-3 bg-white rounded-full text-secondary cursor-pointer hover:scale-110 transition duration-300 shadow-lg"
            onClick={handleNext}
          >
            <MdKeyboardArrowRight size={24} />
          </button>
        </div>
      )}
      {movies?.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
          {movies?.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-3 h-3 rounded-full ${
                currentIndex === idx ? "bg-white" : "bg-gray-400"
              } transition-all duration-300`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PrivateHeroSection;
