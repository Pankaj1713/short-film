import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { trendingMovies } from "../../../../Utils/enums";

const TrendingSection = () => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const trending = useSelector((state) => state?.home?.homeData?.trending);

  const trendingWithCount =
    trending?.map((movie, index) => ({
      ...movie,
      banner: {
        ...movie.banner,
        count: trendingMovies[index % trendingMovies?.length]?.count,
      },
    })) || [];

  if (trending?.length === 0) {
    return null;
  }

  return (
    <div className="px-10 py-10 md:py-28 text-white">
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
                  onClick={() => navigate(`/browse/${movie._id}`)}
                >
                  {/* <img
                    src={movie?.poster?.url}
                    alt={movie?.project?.title}
                    className="w-full h-64 object-fill rounded-lg cursor-pointer"
                  /> */}
                  <img
                    src={movie?.poster?.url}
                    alt={movie?.project?.title}
                    loading="lazy"
                    className="w-full h-64 object-fill rounded-lg cursor-pointer"
                  />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrendingSection;
