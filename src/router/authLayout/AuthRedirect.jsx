// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";
// import { ROUTES } from "../routes";

// const AuthRedirect = () => {
//   const { token, user } = useSelector((state) => state.auth);

//   if (!token || !user) return <Navigate to={ROUTES.LOGIN} replace />;

//   // if (user?.userType === "filmmaker")
//   //   return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
//   // return <Navigate to={ROUTES.PRIVATE_HOME} replace />;
// };

// export default AuthRedirect;

import React from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const AuthRedirect = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center animate-fadeIn">
        <FaExclamationTriangle className="text-yellow-500 text-6xl mx-auto mb-4" />

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Page Not Found
        </h1>

        <p className="text-gray-500 text-sm mb-6">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-block bg-primary text-white px-6 py-3 rounded-lg shadow hover:bg-primary/90 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default AuthRedirect;
