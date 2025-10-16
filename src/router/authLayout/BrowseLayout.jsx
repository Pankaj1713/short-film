// src/router/authLayout/BrowseLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import PrivateHeader from "../../Components/layout/header/privateHeader";
import Footer from "../../Components/layout/footer/footer";
import { useSelector } from "react-redux";

const BrowseLayout = () => {
  const token = useSelector((state) => state.auth.token);
  
  return (
    <div>
      {token && <PrivateHeader />}
      <Outlet />
      <Footer />
    </div>
  );
};

export default BrowseLayout;
