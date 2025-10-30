import React from "react";
import Button from "../common/button";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { ROUTES } from "../../router/routes";

const ConnectSuccess = () => {
  const navigate = useNavigate();

  const handleCloseTab = () => {
    navigate(ROUTES.ADMIN_DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
        <FaCheckCircle className="text-primary text-6xl mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Account Onboard Submitted
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Your information is in review Typically takes 2–3 business days. Time
          spent in review won't count towards your deadline.
        </p>
        <Button variant="primary" onClick={handleCloseTab}>
          Back
        </Button>
      </div>
    </div>
  );
};

export default ConnectSuccess;
