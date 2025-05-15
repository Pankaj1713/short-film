import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../routes";

const ProtctedRoute = () => {
  const token = useSelector((state) => state.auth.token);

  const user = useSelector((state) => state.auth);

  return token ? <Navigate to={ROUTES.PRIVATE_HOME} replace /> : <Outlet />;
};

export default ProtctedRoute;
