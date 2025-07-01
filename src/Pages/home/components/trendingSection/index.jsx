import React, { useRef } from "react";
import { motion } from "framer-motion";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { trendingMovies } from "../../../../Utils/enums";
import { ROUTES } from "../../../../router/routes";

const TrendingSection = () => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const trending = useSelector((state) => state?.home?.homeData?.trending);

  const trendingWithCount =
    trending?.map((movie, index) => ({
      ...movie,
      banner: {
        ...movie.banner,
        count: trendingMovies[index % trendingMovies.length]?.count,
      },
    })) || [];

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  // const handleThumbnailClick = (data) => {
  //   const selectedVideo = data;
  //   navigate(`/player/${encodeURIComponent(selectedVideo)}`);
  // };

  return (
    <div className="px-10 py-10 md:py-20 text-white">
      <h2 className="text-3xl md:text-5xl mb-6 font-bebas">Trending Now</h2>
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex gap-14 overflow-x-auto scrollbar-hide scroll-smooth "
        >
          {trendingWithCount?.map((movie, index) => {
            return (
              <div key={index} className="flex items-center ">
                <img
                  src={movie?.banner?.count}
                  alt={movie?.project?.title}
                  className="w-16 h-16 object-contain mt-20 pr-5"
                />
                <motion.div
                  className="overflow-hidden flex-shrink-0 w-40 md:w-48 relative"
                  whileHover={{ scale: 1.1 }}
                >
                  <img
                    src={movie?.banner?.url}
                    alt={movie?.project?.title}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer"
                    // onClick={() => handleThumbnailClick(movie?.file?.url)}
                    onClick={() =>
                      navigate(ROUTES.BROWSE_MOVIES, {
                        state: { movie: movie },
                      })
                    }
                  />
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between gap-6 mt-6">
          <button
            className="p-3 bg-white rounded-full text-secondary cursor-pointer hover:scale-110 transition duration-300 shadow-lg"
            onClick={scrollLeft}
          >
            <MdKeyboardArrowLeft />
          </button>
          <button
            className="p-3 bg-white rounded-full text-secondary cursor-pointer hover:scale-110 transition duration-300 shadow-lg"
            onClick={scrollRight}
          >
            <MdKeyboardArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrendingSection;
