import React from "react";
import Button from "../../../../Components/common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { IoIosArrowForward } from "react-icons/io";

const ExploreFilms = () => {
  const navigate = useNavigate();
  return (
    <div className="px-4 md:px-12 pb-12">
      <div className="bg-primary rounded-xl flex flex-col items-center py-10 px-5">
        <div className="text-white space-y-3">
          <div className="text-center text-3xl md:text-5xl uppercase font-bebas">
            Explore All Films
          </div>
          <div className="text-center">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
            sagittis, purus pretium lacinia cursus, ante lorem commodo ligula,
            tincidunt imperdiet erat orci eu tellus.
          </div>
        </div>
        <div className="mt-3">
          <Button
            className="bg-white !text-primary flex items-center"
            // onClick={() => navigate(`${ROUTES.REGISTER}?type=maker`)}
          >
            Explore All Films <IoIosArrowForward />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExploreFilms;
