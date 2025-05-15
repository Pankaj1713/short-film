import React from "react";
import { FaFilter } from "react-icons/fa";

const movies = [
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie1.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie2.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie3.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie4.jpg",
  },
  {
    title: "Jurassic World Dominion",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie5.jpg",
  },
  {
    title: "Tenet",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie6.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie1.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie2.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie3.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie4.jpg",
  },
  {
    title: "Jurassic World Dominion",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie5.jpg",
  },
  {
    title: "Tenet",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie6.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie1.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie2.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie3.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie4.jpg",
  },
  {
    title: "Jurassic World Dominion",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie5.jpg",
  },
  {
    title: "Tenet",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie6.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie1.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie2.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie3.jpg",
  },
  {
    title: "Pacific Rim Uprising",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie4.jpg",
  },
  {
    title: "Jurassic World Dominion",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie5.jpg",
  },
  {
    title: "Tenet",
    genre: "Drama",
    year: 2008,
    duration: "2h 5min",
    image: "/images/movies/movie6.jpg",
  },
];

const ShortFilms = () => {
  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="text-3xl md:text-5xl font-bebas font-bold mb-6">
        ALL SHORT FILMS
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 bg-[#1f1f1f] rounded-xl p-4 space-y-3 text-sm self-start">
          <div className="flex justify-between items-center text-lg font-semibold border-b border-gray-700 pb-2">
            <div className="flex items-center gap-2">
              <FaFilter /> Filter
            </div>
            <button className="text-[#E80E0E] text-sm hover:underline">
              ✕ Clear all
            </button>
          </div>
          {Array.from({ length: 6 }).map((_, i) => (
            <details key={i} className="px-3 py-2  border-b-borderColor">
              <summary className="cursor-pointer">Filter {i + 1}</summary>
            </details>
          ))}
        </div>

        {/* Movie Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden group shadow-lg"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition duration-300"></div>
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <p className="text-sm text-gray-300 mb-1">{movie.genre}</p>
                <h3 className="text-lg font-bold leading-tight">
                  {movie.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {movie.year} | {movie.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortFilms;
