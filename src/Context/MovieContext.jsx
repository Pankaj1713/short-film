import React, { createContext, useContext, useState, useCallback } from "react";

const MovieContext = createContext();

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovieContext must be used within a MovieProvider");
  }
  return context;
};

export const MovieProvider = ({ children }) => {
  const [currentMovie, setCurrentMovie] = useState(null);

  const updateMovie = useCallback((movie) => {
    setCurrentMovie(movie);
  }, []);

  const clearMovie = useCallback(() => {
    setCurrentMovie(null);
  }, []);

  return (
    <MovieContext.Provider value={{ currentMovie, updateMovie, clearMovie }}>
      {children}
    </MovieContext.Provider>
  );
};
