import React from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "../routes";
import PrivateHeader from "../../Components/layout/header/privateHeader";
import Footer from "../../Components/layout/footer/footer";

const PrivateLayout = () => {
  const token = useSelector((state) => state?.auth?.token);
  const location = useLocation();

  const hideLayout = location.pathname.startsWith("/player/");

  if (!token) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }
  // <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;

  return (
    <>
      {!hideLayout && <PrivateHeader />}
      <Outlet />
      {!hideLayout && <Footer />}
    </>
  );
};

export default PrivateLayout;
