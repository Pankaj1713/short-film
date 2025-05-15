import React from "react";
import Dashboard from "./pages/dashboard";
import PublishedMovies from "./pages/publishedMovies";

const MakerDashboard = () => {
  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <Dashboard />
      <PublishedMovies />
    </div>
  );
};

export default MakerDashboard;
