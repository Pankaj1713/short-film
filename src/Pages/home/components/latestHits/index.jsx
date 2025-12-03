import React from "react";
import Button from "../../../../Components/common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";

const LatestHits = () => {
  const navigate = useNavigate();
  return (
    <div className="px-4 md:py-10 flex flex-col md:flex-row items-center w-full gap-6">
      {/* Left Section */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
        <div className="text-white">
          <div className="text-3xl md:text-5xl uppercase font-bebas">
            Catch the Best in Short Film
          </div>
          <div className="text-base md:text-xl text-paragraphColor leading-relaxed mt-2">
            Stay on the cutting edge of entertainment! The Short Film Show
            features the newest Short Films and TV shows, ensuring you never
            miss out on the hits everyone is talking about.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Button
            variant="primary"
            onClick={() => {
              navigate(ROUTES.LOGIN);
            }}
          >
            Watch Now
          </Button>
          {/* <Button
            onClick={() => {
              navigate(ROUTES.LOGIN);
            }}
            variant="secondary"
          >
            Submit
          </Button> */}
        </div>
      </div>

      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="/images/shortHitss.png"
          alt="Hits"
          className="w-full max-w-sm md:max-w-full h-auto"
        />
      </div>
    </div>
  );
};

export default LatestHits;
