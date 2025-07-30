import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { FaCirclePlay } from "react-icons/fa6";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";
import { formatDuration } from "../../../../Utils/utils";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";

const sliderVariants = {
  incoming: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    scale: 1.3,
    opacity: 0,
    rotate: direction > 0 ? 5 : -5,
  }),
  active: {
    x: 0,
    scale: [1, 1.1, 1],
    opacity: [0, 1],
    rotate: [2, 0, -2, 0],
  },
  exit: (direction) => ({
    x: direction > 0 ? "-100%" : "100%",
    scale: 1,
    opacity: 0.2,
    rotate: direction > 0 ? -5 : 5,
  }),
};

const sliderTransition = {
  duration: 1.2,
  ease: [0.42, 0, 0.58, 1],
};

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      const res = await getAPI(APIS.HOME_LIST);
      setMovies(res?.data?.banner || []);
    };
    getData();
  }, []);

  useEffect(() => {
    if (!movies.length) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, movies]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex === movies.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? movies.length - 1 : prevIndex - 1
    );
  };

  if (!Array.isArray(movies) || movies.length === 0) {
    return <div className="h-[90vh] w-full bg-black" />;
  }

  const item = movies[currentIndex];


  // const progress = (200 / 10) * 100;
  // const remainingTime = 300 - 38;
  //   const progress =
  //   (currentMovie.watchedTime / currentMovie.totalDuration) * 100;
  // const remainingTime = currentMovie.totalDuration - currentMovie.watchedTime;

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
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
            alt="Movie Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" />
        </motion.div>
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute inset-0 flex flex-col justify-center text-white px-10 z-10"
      >
        <h1 className="md:text-[56px] text-3xl font-bold font-bebas">
          {item.project?.title || ""}
        </h1>
        <div className="flex items-center gap-4 mt-2 text-sm">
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
                By {item.project.directors.map((d) => d.name).join(", ")}
              </span>
              <span>|</span>
            </>
          )}
          {/* Duration */}
          {item.project?.duration && (
            <span>{formatDuration(item.project.duration)}</span>
          )}
          {/* Stars */}
          {/* <span className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => {
              const rating = typeof item.rating === "number" ? item.rating : 0;
              if (i + 1 <= Math.floor(rating)) {
                return <FaStar key={i} className="text-primary" />;
              } else if (i + 1 === Math.floor(rating) + 1 && rating % 1 !== 0) {
                return <FaStarHalfAlt key={i} className="text-primary" />;
              } else {
                return <FaStar key={i} className="text-gray-500" />;
              }
            })}
          </span> */}
        </div>
        <p className="mt-4 max-w-lg">{item.project?.synopsis || ""}</p>

        {/* <div className="mt-4 w-full max-w-md flex items-center gap-2">
          <div className="w-full h-2 bg-gray-700 rounded-full relative min-w-0">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-sm flex-shrink-0">
            {remainingTime}m remaining
            {remainingTime}m remaining
          </div>
        </div> */}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mt-6 px-6 py-3 bg-primary text-white font-semibold rounded-lg w-1/2 flex items-center justify-center gap-2"
          onClick={() =>
            navigate(ROUTES.WATCH_MOVIE, { state: { movie: item } })
          }
          // onClick={() => navigate(ROUTES.WATCH_MOVIE)}
        >
          <FaCirclePlay /> Watch
        </motion.button>
      </motion.div>

      <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

      {movies.length > 1 && (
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
      {movies.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
          {movies.map((_, idx) => (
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

export default HeroSection;
