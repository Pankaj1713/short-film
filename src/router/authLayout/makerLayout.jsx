// import React from "react";
// import { Outlet, Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { ROUTES } from "../routes";
// import Footer from "../../Components/layout/footer/footer";
// import MakerHeader from "../../Components/layout/header/makerHeader";

// const MakerLayout = () => {
//   const userType = useSelector((state) => state.auth.viewMode);

//   if (userType === "filmmaker") {
//     return (
//       <>
//         <MakerHeader />
//         <Outlet />
//         <Footer />
//       </>
//     );
//   }

//   return <Navigate to={ROUTES.LOGIN} replace />;
// };

// export default MakerLayout;

import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../../Components/layout/footer/footer";
import MakerHeader from "../../Components/layout/header/makerHeader";

const MakerLayout = () => {
  return (
    <div>
      <MakerHeader />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MakerLayout;
