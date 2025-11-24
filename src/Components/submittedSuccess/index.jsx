import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import Button from "../common/button"; // your custom button
import { ROUTES } from "../../router/routes";

const FilmSubmissionSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center animate-fadeIn">
        <FaCheckCircle className="text-primary text-6xl mx-auto mb-4" />

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Your film has been submitted successfully.
        </h1>

        <p className="text-gray-500 text-sm mb-6">
          You can view your submission under <strong>Pending</strong> in your
          Filmmaker Dashboard.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          {/* Go to Dashboard */}
          <Button
            variant="primary"
            onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)}
          >
            Go to Dashboard
          </Button>

          {/* Upload Another Film */}
          <Button
            variant="outline"
            onClick={() => navigate(ROUTES.MOVIE_SUBMISSION)}
          >
            Upload Another Film
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilmSubmissionSuccess;
