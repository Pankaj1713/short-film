import React, { useEffect, useState } from "react";
import { FaSlidersH } from "react-icons/fa";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { languageOptions } from "../../Utils/enums";
import { AiOutlineClose } from "react-icons/ai";

const durations = ["Short", "Medium", "Micro"];

const ShortFilms = () => {
  const [genres, setGenres] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedDurations, setSelectedDurations] = useState([]);
  const [countryList, setCountryList] = useState([]);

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

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await getAPI(APIS.GET_GENRES);
        setGenres(res?.data?.data || []);
      } catch (err) {
        console.error("Failed to load genres", err);
      }
    };

    countries.registerLocale(enLocale);
    const countryObj = countries.getNames("en", { select: "official" });
    const countryArray = Object.values(countryObj).sort();
    setCountryList(countryArray);

    fetchGenres();
  }, []);

  const handleToggle = (value, setValue, current) => {
    if (current.includes(value)) {
      setValue(current.filter((v) => v !== value));
    } else {
      setValue([...current, value]);
    }
  };

  const handleClearAll = () => {
    setSelectedGenres([]);
    setSelectedLanguages([]);
    setSelectedCountries([]);
    setSelectedDurations([]);
  };

  const renderTags = (items, selectedItems, setItems) => (
    <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-1">
      {items.map((item) => {
        const isSelected = selectedItems.includes(item);
        return (
          <button
            key={item}
            onClick={() => handleToggle(item, setItems, selectedItems)}
            className={`px-3 py-2 rounded-lg border text-sm capitalize transition-all duration-200 flex-shrink-0 inline-flex items-center ${
              isSelected
                ? "bg-transparent border-primary text-primary"
                : "border-borderColor text-paragraphColor hover:border-primary hover:text-primary"
            }`}
          >
            {item}
            <span
              className={`ml-1 text-lg font-semibold transition-opacity ${
                isSelected ? "opacity-100" : "opacity-0"
              }`}
            >
              <AiOutlineClose />
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="text-3xl md:text-5xl font-bebas font-bold mb-6">
        ALL SHORT FILMS
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 bg-[#1f1f1f] rounded-xl p-4 space-y-3 text-sm self-start">
          <div className="flex justify-between items-center text-lg font-semibold border-b border-borderColor pb-2">
            <div className="flex items-center gap-2">
              <FaSlidersH /> Filter
            </div>
            <button
              onClick={handleClearAll}
              className="text-[#D22F27] text-sm hover:underline flex items-center gap-1"
            >
              <AiOutlineClose /> Clear all
            </button>
          </div>

          {/* Genre */}
          <details open className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Genre
            </summary>
            <div className="flex flex-wrap gap-2">
              {renderTags(
                genres.map((g) => g.name),
                selectedGenres,
                setSelectedGenres
              )}
            </div>
          </details>

          <details open className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Language
            </summary>
            <div className="flex flex-wrap gap-2">
              {renderTags(
                languageOptions.map((l) => l.label),
                selectedLanguages,
                setSelectedLanguages
              )}
            </div>
          </details>

          <details open className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Country of Origin
            </summary>
            <div className="flex flex-wrap gap-2">
              {renderTags(countryList, selectedCountries, setSelectedCountries)}
            </div>
          </details>

          {/* Duration */}
          <details open className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Duration
            </summary>
            <div className="flex flex-wrap gap-2">
              {renderTags(durations, selectedDurations, setSelectedDurations)}
            </div>
          </details>

          {/* Placeholder Filters */}
          <details className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Collection
            </summary>
          </details>
          <details className="px-2 py-2 border-b border-borderColor">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Editors choice
            </summary>
          </details>
          <details className="px-2 py-2">
            <summary className="cursor-pointer text-base font-medium text-white mb-2">
              Sponsored
            </summary>
          </details>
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
