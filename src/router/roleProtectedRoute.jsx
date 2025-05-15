import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "./routes";

const RoleProtectedRoute = ({ children, allowedRole }) => {
  const userType = useSelector((state) => state.auth.user?.userType);
  const token = useSelector((state) => state.auth.token);

  if (!token) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (userType !== allowedRole) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
};

export default RoleProtectedRoute;
