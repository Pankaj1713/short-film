import React from "react";
import Button from "../../../../Components/common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { IoIosArrowForward } from "react-icons/io";

const ApplyFilm = () => {
  const navigate = useNavigate();
  return (
    <div className="px-10 md:px-16 pb-12">
      <div className="bg-primary rounded-xl flex flex-col items-center py-10 px-5">
        <div className="text-white space-y-3">
          <div className="text-center text-3xl md:text-5xl uppercase font-bebas">
            Ready to Share Your Story?
          </div>
          <div className="text-center">
            The Short Film Show is your platform to showcase powerful stories,
            connect with global audiences, and be part of a movement celebrating
            emerging filmmakers. Submit your short film, grow your reach, and
            start earning from your creativity.
          </div>
        </div>
        <div className="mt-3">
          <Button
            className="bg-white !text-primary flex items-center"
            onClick={() => navigate(`${ROUTES.REGISTER}?type=maker`)}
          >
            Submit Your Film <IoIosArrowForward />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ApplyFilm;
