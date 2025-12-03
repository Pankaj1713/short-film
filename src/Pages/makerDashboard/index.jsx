import React from "react";
import Dashboard from "./pages/dashboard";
import PublishedMovies from "./pages/publishedMovies";

const MakerDashboard = () => {
  return (
    <div className="bg-secondary px-4 py-10 md:pt-20 md:pb-4 text-white">
      <Dashboard />
    </div>
  );
};

export default MakerDashboard;
