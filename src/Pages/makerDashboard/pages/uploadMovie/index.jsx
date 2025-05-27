import React from "react";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";

const cardsdata = [
  { title: "Upload Movie from System", path: ROUTES.MOVIE_SUBMISSION },
  // { title: "Upload Movie from Film Freeway", path: "" },
];

const UploadMovie = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10">
        Upload Movie
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
        {cardsdata.map((card, index) => (
          <div
            key={index}
            className="bg-bgGray py-16 rounded-2xl cursor-pointer"
            onClick={() => navigate(card?.path)}
          >
            <div className="flex flex-col items-center">
              <div className="text-2xl">{card?.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadMovie;
