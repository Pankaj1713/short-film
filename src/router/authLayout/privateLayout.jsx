// import React from "react";
// import { Outlet, Navigate, useLocation } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { ROUTES } from "../routes";
// import PrivateHeader from "../../Components/layout/header/privateHeader";
// import Footer from "../../Components/layout/footer/footer";

// const PrivateLayout = () => {

//   const token = useSelector((state) => state?.auth?.token);
//   const location = useLocation();

//   const hideLayout = location.pathname.startsWith("/player/");

//   if (!token) {
//     return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
//   }

//   return (
//     <>
//       {!hideLayout && <PrivateHeader />}
//       <Outlet />
//       {!hideLayout && <Footer />}
//     </>
//   );
// };

// export default PrivateLayout;

import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import PrivateHeader from "../../Components/layout/header/privateHeader";
import { useSelector } from "react-redux";
import { ROUTES } from "../routes";
import Footer from "../../Components/layout/footer/footer";

const PrivateLayout = () => {
  const location = useLocation();
  const token = useSelector((state) => state?.auth?.token);

  if (!token) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  const hideLayout = location.pathname.startsWith("/player/");
  return (
    <div>
      {!hideLayout && <PrivateHeader />}
      <Outlet />
      {!hideLayout && <Footer />}
    </div>
  );
};

export default PrivateLayout;
