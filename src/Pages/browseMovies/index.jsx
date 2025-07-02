import React, { useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";

const BrowseMovies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const onMovieSelect = (movie) => {
    setSelectedMovie(movie);
  };
  return (
    <div className="bg-secondary text-white">
      <Movies onMovieSelect={onMovieSelect} />
      <ShortMovie selectedMovie={selectedMovie} />
      <RelatedFilms selectedMovie={selectedMovie} />
    </div>
  );
};

export default BrowseMovies;
