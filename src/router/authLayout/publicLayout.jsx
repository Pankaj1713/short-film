import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import PublicHeader from "../../Components/layout/header/publicHeader";
import Footer from "../../Components/layout/footer/footer";
import { ROUTES } from "../routes";

const PublicLayout = () => {
  const { token, user } = useSelector((state) => state.auth);
  const location = useLocation();

  // Allow browse routes to pass through for both authenticated and non-authenticated users
  const isBrowseRoute = location.pathname.startsWith('/browse/');

  // if (token && user?.userType === "filmmaker")
  //   return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
  if (token && !isBrowseRoute) return <Navigate to={ROUTES.PRIVATE_HOME} replace />;
  // if (token && user?.userType === "filmmaker")
  //   return <Navigate to={ROUTES.ADMIN_DASHBOARD} replace />;
  // if (token && user?.userType === "user")
  //   return <Navigate to={ROUTES.PRIVATE_HOME} replace />;

  return (
    <div>
      <PublicHeader />
      <Outlet />
      <Footer />
    </div>
  );
};

export default PublicLayout;
