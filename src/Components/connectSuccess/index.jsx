import React from "react";
import Button from "../common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../router/routes";

const ConnectSuccess = () => {
  const navigate = useNavigate();
  const handleCloseTab = () => {
    navigate(ROUTES.ADMIN_DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
        <div className="text-green-600 text-6xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Account Onboard Successful
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you! Your account has been processed successfully.
        </p>
        <Button variant="primary" onClick={handleCloseTab}>
          Back
        </Button>
      </div>
    </div>
  );
};

export default ConnectSuccess;
