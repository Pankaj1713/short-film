import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "../routes";

const AuthRedirect = () => {
  const { token, user } = useSelector((state) => state.auth);

  if (!token || !user) return <Navigate to={ROUTES.LOGIN} replace />;

  // if (user?.userType === "filmmaker")
  //   return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
  // return <Navigate to={ROUTES.PRIVATE_HOME} replace />;
};

export default AuthRedirect;

// import React from "react";
// import { Link } from "react-router-dom";

// const AuthRedirect = () => {
//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
//       <div className="text-center">
//         <h1 className="text-9xl font-bold text-gray-800">404</h1>
//         <p className="text-2xl mt-4 text-gray-600">Oops! Page not found.</p>
//         <p className="text-gray-500 mt-2">
//           The page you’re looking for doesn’t exist or has been moved.
//         </p>
//         <Link
//           to="/"
//           className="mt-6 inline-block bg-primary text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
//         >
//           Go Home
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default AuthRedirect;
