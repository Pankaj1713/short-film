import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "../routes";
import PrivateHeader from "../../Components/layout/header/privateHeader";
import Footer from "../../Components/layout/footer/footer";

const PrivateLayout = () => {
  const userType = useSelector((state) => state?.auth?.user?.userType);

  if (userType === "user") {
    return (
      <>
        <PrivateHeader />
        <Outlet />
        <Footer />
      </>
    );
  }

  return <Navigate to={ROUTES.LOGIN} replace />;
};

export default PrivateLayout;
