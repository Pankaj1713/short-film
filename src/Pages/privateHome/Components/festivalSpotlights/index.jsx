import React from "react";
import { useSelector } from "react-redux";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";

const FestivalSpotlights = () => {
  const festivalSpotlights = useSelector(
    (state) => state?.home?.homeData?.spotLights
  );

  if (festivalSpotlights?.length === 0) {
    return null;
  }

  const navigate = useNavigate();
  return (
    <div className="bg-black text-white p-6">
      <h2 className="text-3xl md:text-5xl font-bold font-bebas mb-6 uppercase">
        festival spotlight
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {festivalSpotlights?.map((movie, index) => (
          <div key={index}>
            <img
              src={movie.poster?.url}
              alt={movie.title}
              className="w-full h-36 object-cover rounded-md cursor-pointer"
              // onClick={() =>
              //   navigate(ROUTES.BROWSE_MOVIES, {
              //     state: { movie: movie },
              //   })
              // }
              onClick={() => navigate(`/browse/${movie._id}`)}
            />
            <p className="mt-1 text-sm">{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FestivalSpotlights;
