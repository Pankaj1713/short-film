import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const FestivalSpotlights = () => {
  const festivalSpotlights = useSelector(
    (state) => state?.home?.homeData?.spotLights
  );

  if (!festivalSpotlights?.length) return null;

  const navigate = useNavigate();

  return (
    <div className="px-10 py-10 md:py-28 text-white bg-black">
      <h2 className="text-3xl md:text-5xl mb-6 font-bebas uppercase">
        Festival Spotlight
      </h2>

      <div className="relative">
        <div className="flex gap-14 overflow-x-auto scrollbar-hide scroll-smooth">
          {festivalSpotlights.map((movie, index) => (
            <div key={index} className="flex items-center">
              <div
                className="overflow-hidden flex-shrink-0 w-40 md:w-48 relative"
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                <img
                  src={movie.poster?.url}
                  alt={movie.title}
                  className="w-full h-64 object-fill rounded-lg cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FestivalSpotlights;
