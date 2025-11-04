// import React, { useEffect, useState } from "react";
// import { FaSlidersH, FaFilm } from "react-icons/fa";
// import { getAPI } from "../../api/services";
// import { APIS } from "../../api/endPoints";
// import countries from "i18n-iso-countries";
// import enLocale from "i18n-iso-countries/langs/en.json";
// import { languageOptions } from "../../Utils/enums";
// import { AiOutlineClose } from "react-icons/ai";
// import moment from "moment";
// import { formatDuration } from "../../Utils/utils";
// import { Checkbox } from "@material-tailwind/react";
// import { useNavigate } from "react-router-dom";
// import { ROUTES } from "../../router/routes";
// import { motion } from "framer-motion";
// import Button from "../../Components/common/button";
// import { toast } from "react-toastify";

// const MovieCardSkeleton = () => (
//   <div className="relative rounded-xl overflow-hidden bg-[#202020] animate-pulse shadow-lg">
//     <div className="w-full h-60 bg-gray-700" />
//     <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-2">
//       <div className="h-6 w-24 bg-gray-600 rounded-md" />
//       <div className="h-4 w-1/2 bg-gray-700 rounded-md" />
//       <div className="h-3 w-20 bg-gray-800 rounded-md" />
//     </div>
//   </div>
// );

// const ShortFilms = () => {
//   const [genres, setGenres] = useState([]);
//   const [selectedGenres, setSelectedGenres] = useState([]);
//   const [selectedLanguages, setSelectedLanguages] = useState([]);
//   const [selectedCountries, setSelectedCountries] = useState([]);
//   const [countryList, setCountryList] = useState([]);
//   const [movies, setMovies] = useState([]);
//   const [isFetching, setIsFetching] = useState(false);
//   const [isEditorChoice, setIsEditorChoice] = useState(false);
//   const [isSponsored, setIsSponsored] = useState(false);
//   const [durationRange, setDurationRange] = useState(15);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchMovies = async () => {
//       try {
//         setIsFetching(true);

//         let url = `${APIS.MOVIES_LIST_DATA}?page=0&limit=30&duration=${durationRange}`;

//         if (selectedCountries?.length) {
//           url += `&country=${selectedCountries.join(",")}`;
//         }
//         if (selectedLanguages?.length) {
//           url += `&language=${selectedLanguages.join(",")}`;
//         }
//         if (selectedGenres?.length > 0) {
//           if (selectedGenres?.length === 1) {
//             url += `&category[]=${selectedGenres[0]}`;
//           } else {
//             url += selectedGenres.map((id) => `&category=${id}`).join("");
//           }
//         }

//         if (isSponsored) {
//           url += `&type=sponsored`;
//         } else if (isEditorChoice) {
//           url += `&type=editorChoice`;
//         }

//         const res = await getAPI(url);
//         setMovies(res?.data?.data || []);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setIsFetching(false);
//       }
//     };

//     fetchMovies();
//   }, [
//     selectedCountries,
//     selectedLanguages,
//     selectedGenres,
//     isEditorChoice,
//     isSponsored,
//     durationRange,
//   ]);

//   useEffect(() => {
//     const fetchGenres = async () => {
//       try {
//         const res = await getAPI(`${APIS.GET_GENRES}?limit=25`);
//         setGenres(res?.data?.data || []);
//       } catch (err) {
//         console.error("Failed to load genres", err);
//       }
//     };

//     countries.registerLocale(enLocale);
//     const countryObj = countries.getNames("en", { select: "official" });
//     const countryArray = Object.values(countryObj).sort();
//     setCountryList(countryArray);

//     fetchGenres();
//   }, []);

//   const handleToggle = (value, setValue, current) => {
//     if (current.includes(value)) {
//       setValue(current.filter((v) => v !== value));
//     } else {
//       setValue([...current, value]);
//     }
//   };

//   const handleClearAll = () => {
//     setSelectedGenres([]);
//     setSelectedLanguages([]);
//     setSelectedCountries([]);
//     setDurationRange(15);
//     setIsSponsored(false);
//     setIsEditorChoice(false);
//   };

//   const renderTags = (items, selectedItems, setItems) => (
//     <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap pb-1">
//       {items.map((item) => {
//         const id = item._id || item;
//         const label = item.name || item;
//         const isSelected = selectedItems.includes(id);
//         return (
//           <button
//             key={id}
//             onClick={() => handleToggle(id, setItems, selectedItems)}
//             className={`px-3 py-2 rounded-lg border text-sm capitalize transition-all duration-200 flex-shrink-0 inline-flex items-center ${
//               isSelected
//                 ? "bg-transparent border-primary text-primary"
//                 : "border-borderColor text-paragraphColor hover:border-primary hover:text-primary"
//             }`}
//           >
//             {label}
//             <span
//               className={`ml-1 text-lg font-semibold transition-opacity ${
//                 isSelected ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <AiOutlineClose />
//             </span>
//           </button>
//         );
//       })}
//     </div>
//   );

//   return (
//     <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
//       <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3 tracking-wide">
//         All Short Films
//       </div>

//       <div className="flex flex-col md:flex-row gap-6 items-start">
//         {/* Filters Sidebar */}
//         <div className="w-full md:w-64 bg-[#1f1f1f] rounded-xl p-4 space-y-3 text-sm self-start">
//           <div className="flex justify-between items-center text-lg font-semibold border-b border-borderColor pb-2">
//             <div className="flex items-center gap-2">
//               <FaSlidersH /> Filter
//             </div>
//             <button
//               onClick={handleClearAll}
//               className="text-[#D22F27] text-sm hover:underline flex items-center gap-1"
//             >
//               <AiOutlineClose /> Clear all
//             </button>
//           </div>

//           {/* Genre */}
//           <details open className="px-2 py-2 border-b border-borderColor">
//             <summary className="cursor-pointer text-base font-medium text-white mb-2">
//               Genre
//             </summary>
//             <div className="flex flex-wrap gap-2">
//               {renderTags(genres, selectedGenres, setSelectedGenres)}
//             </div>
//           </details>

//           {/* Language */}
//           <details open className="px-2 py-2 border-b border-borderColor">
//             <summary className="cursor-pointer text-base font-medium text-white mb-2">
//               Language
//             </summary>
//             <div className="flex flex-wrap gap-2">
//               {renderTags(
//                 languageOptions.map((l) => l.label),
//                 selectedLanguages,
//                 setSelectedLanguages
//               )}
//             </div>
//           </details>

//           {/* Country */}
//           <details open className="px-2 py-2 border-b border-borderColor">
//             <summary className="cursor-pointer text-base font-medium text-white mb-2">
//               Country of Origin
//             </summary>
//             <div className="flex flex-wrap gap-2">
//               {renderTags(countryList, selectedCountries, setSelectedCountries)}
//             </div>
//           </details>

//           {/* Duration */}
//           <details open className="px-2 py-2 border-b border-borderColor">
//             <summary className="cursor-pointer text-base font-medium text-white mb-2">
//               Duration
//             </summary>

//             <div className="mt-3">
//               <label
//                 htmlFor="durationSlider"
//                 className="block mb-1 text-sm text-gray-300"
//               >
//                 Max Duration: {durationRange} min
//               </label>
//               <input
//                 id="durationSlider"
//                 type="range"
//                 min={0}
//                 max={60}
//                 step={5}
//                 value={durationRange}
//                 // onChange={(e) => setDurationRange(Number(e.target.value))}
//                 onChange={(e) => {
//                   const val = Number(e.target.value);
//                   if (val === 0) {
//                     setDurationRange(5);
//                     return;
//                   }
//                   setDurationRange(val);
//                 }}
//                 className="w-full accent-primary"
//               />
//             </div>
//           </details>

//           {/* Collection */}
//           <details open className="px-2 py-2 border-b border-borderColor">
//             <summary className="cursor-pointer text-base font-medium text-white mb-2">
//               Collection
//             </summary>

//             <div className="flex flex-col gap-3 mt-2 ml-1">
//               <div className="flex items-center gap-3">
//                 <Checkbox
//                   id="editorChoice"
//                   color="amber"
//                   crossOrigin={undefined}
//                   className="h-4 w-4"
//                   ripple={false}
//                   checked={isEditorChoice}
//                   onChange={() => setIsEditorChoice((v) => !v)}
//                 />
//                 <label
//                   htmlFor="editorChoice"
//                   className="cursor-pointer text-base font-medium text-white select-none"
//                 >
//                   Editor's Choice
//                 </label>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Checkbox
//                   id="sponsored"
//                   color="amber"
//                   crossOrigin={undefined}
//                   className="h-4 w-4"
//                   ripple={false}
//                   checked={isSponsored}
//                   onChange={() => setIsSponsored((v) => !v)}
//                 />
//                 <label
//                   htmlFor="sponsored"
//                   className="cursor-pointer text-base font-medium text-white select-none"
//                 >
//                   Sponsored
//                 </label>
//               </div>
//             </div>
//           </details>
//         </div>

//         {/* Movie Grid */}
//         <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
//           {isFetching ? (
//             Array.from({ length: 8 }).map((_, i) => (
//               <MovieCardSkeleton key={i} />
//             ))
//           ) : movies.length === 0 ? (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="col-span-full flex flex-col items-center justify-center text-center py-20 text-gray-400 space-y-6"
//             >
//               <div className="relative">
//                 <div className="absolute -inset-2 bg-primary/30 blur-3xl rounded-full"></div>
//                 <FaFilm className="relative text-6xl text-primary" />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-semibold text-white mb-2">
//                   No shortfilm Found
//                 </h2>
//                 <p className="text-gray-400 max-w-md mx-auto">
//                   Try adjusting your filters or check back later for new short
//                   films.
//                 </p>
//               </div>
//               <Button
//                 variant="primary"
//                 className="mt-4"
//                 onClick={() => navigate(ROUTES.HOME)}
//               >
//                 Go Back Home
//               </Button>
//             </motion.div>
//           ) : (
//             movies?.map((movie, index) => (
//               <motion.div
//                 key={index}
//                 className="relative rounded-xl overflow-hidden group shadow-lg cursor-pointer"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.3 }}
//                 onClick={() => navigate(`/browse/${movie._id}`)}
//               >
//                 <img
//                   src={movie?.banner?.url}
//                   alt={movie?.project?.title}
//                   loading="lazy"
//                   className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
//                 />
//                 <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition duration-300"></div>
//                 <div className="absolute bottom-4 left-4 right-4 z-10">
//                   {movie?.project?.genres?.length > 0 ? (
//                     movie?.project?.genres
//                       ?.slice(0, 1)
//                       ?.map((genre, index) =>
//                         genre?.logo ? (
//                           <img
//                             key={index}
//                             src={genre.logo}
//                             alt={genre.name || `Genre ${index + 1}`}
//                             loading="lazy"
//                             className="h-10 w-auto object-contain mb-2"
//                           />
//                         ) : null
//                       )
//                   ) : (
//                     <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
//                       N/A
//                     </p>
//                   )}
//                   <h3 className="text-lg font-bold leading-tight">
//                     {movie?.project?.title}
//                   </h3>
//                   <p className="text-xs text-gray-300">
//                     {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
//                     {formatDuration(movie?.project?.duration)}
//                   </p>
//                 </div>
//               </motion.div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ShortFilms;

import React, { useEffect, useState } from "react";
import { FaSlidersH, FaFilm } from "react-icons/fa";
import { getAPI } from "../../api/services";
import { APIS } from "../../api/endPoints";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { languageOptions } from "../../Utils/enums";
import { AiOutlineClose } from "react-icons/ai";
import moment from "moment";
import { formatDuration } from "../../Utils/utils";
import { Checkbox } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../router/routes";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../Components/common/button";

const MovieCardSkeleton = () => (
  <div className="relative rounded-xl overflow-hidden bg-[#202020] animate-pulse shadow-lg">
    <div className="w-full h-60 bg-gray-700" />
    <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-2">
      <div className="h-6 w-24 bg-gray-600 rounded-md" />
      <div className="h-4 w-1/2 bg-gray-700 rounded-md" />
      <div className="h-3 w-20 bg-gray-800 rounded-md" />
    </div>
  </div>
);

const ShortFilms = () => {
  const [tempGenres, setTempGenres] = useState([]);
  const [tempLanguages, setTempLanguages] = useState([]);
  const [tempCountries, setTempCountries] = useState([]);
  const [tempEditorChoice, setTempEditorChoice] = useState(false);
  const [tempSponsored, setTempSponsored] = useState(false);
  const [tempDurationRange, setTempDurationRange] = useState(15);

  const [appliedFilters, setAppliedFilters] = useState({
    genres: [],
    languages: [],
    countries: [],
    editorChoice: false,
    sponsored: false,
    durationRange: 15,
    fetchKey: 0,
  });

  const [genresList, setGenresList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [movies, setMovies] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTempGenres(appliedFilters.genres);
    setTempLanguages(appliedFilters.languages);
    setTempCountries(appliedFilters.countries);
    setTempEditorChoice(appliedFilters.editorChoice);
    setTempSponsored(appliedFilters.sponsored);
    setTempDurationRange(appliedFilters.durationRange);
  }, [isFilterDrawerOpen]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsFetching(true);
        const {
          genres,
          languages,
          countries,
          editorChoice,
          sponsored,
          durationRange,
        } = appliedFilters;

        let url = `${APIS.MOVIES_LIST_DATA}?page=0&limit=30&duration=${durationRange}`;

        if (countries?.length) {
          url += `&country=${countries.join(",")}`;
        }
        if (languages?.length) {
          url += `&language=${languages.join(",")}`;
        }
        if (genres?.length > 0) {
          if (genres?.length === 1) {
            url += `&category[]=${genres[0]}`;
          } else {
            url += genres.map((id) => `&category=${id}`).join("");
          }
        }

        if (sponsored) {
          url += `&type=sponsored`;
        } else if (editorChoice) {
          url += `&type=editorChoice`;
        }

        const res = await getAPI(url);
        setMovies(res?.data?.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchMovies();
  }, [appliedFilters]);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await getAPI(`${APIS.GET_GENRES}?limit=25`);
        setGenresList(res?.data?.data || []);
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

  const handleApplyFilters = () => {
    setAppliedFilters((prev) => ({
      genres: tempGenres,
      languages: tempLanguages,
      countries: tempCountries,
      editorChoice: tempEditorChoice,
      sponsored: tempSponsored,
      durationRange: tempDurationRange,
      fetchKey: prev.fetchKey + 1,
    }));
    setIsFilterDrawerOpen(false);
  };

  const handleClearAll = () => {
    setTempGenres([]);
    setTempLanguages([]);
    setTempCountries([]);
    setTempDurationRange(15);
    setTempSponsored(false);
    setTempEditorChoice(false);

    setAppliedFilters((prev) => ({
      genres: [],
      languages: [],
      countries: [],
      editorChoice: false,
      sponsored: false,
      durationRange: 15,
      fetchKey: prev.fetchKey + 1,
    }));
    setIsFilterDrawerOpen(false);
  };

  const renderTags = (items, selectedItems, setItems) => (
    <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap pb-1">
      {items.map((item) => {
        const id = item._id || item;
        const label = item.name || item;
        const isSelected = selectedItems.includes(id);
        return (
          <button
            key={id}
            onClick={() => handleToggle(id, setItems, selectedItems)}
            className={`px-3 py-2 rounded-lg border text-sm capitalize transition-all duration-200 flex-shrink-0 inline-flex items-center ${
              isSelected
                ? "bg-transparent border-primary text-primary"
                : "border-borderColor text-paragraphColor hover:border-primary hover:text-primary"
            }`}
          >
            {label}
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

  const FilterContent = ({ closeDrawer }) => (
    <div className="space-y-3 text-sm self-start">
      <div className="flex justify-between items-center text-lg font-semibold border-b border-borderColor pb-2">
        <div className="flex items-center gap-2">
          <FaSlidersH /> Filter
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleClearAll}
            className="text-[#D22F27] text-sm hover:underline flex items-center gap-1"
          >
            <AiOutlineClose /> Clear all
          </button>
          {closeDrawer && (
            <button onClick={closeDrawer} className="md:hidden">
              <AiOutlineClose className="text-xl text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Genre */}
      <details open className="px-2 py-2 border-b border-borderColor">
        <summary className="cursor-pointer text-base font-medium text-white mb-2">
          Genre
        </summary>
        <div className="flex flex-wrap gap-2">
          {renderTags(genresList, tempGenres, setTempGenres)}
        </div>
      </details>

      {/* Language */}
      <details open className="px-2 py-2 border-b border-borderColor">
        <summary className="cursor-pointer text-base font-medium text-white mb-2">
          Language
        </summary>
        <div className="flex flex-wrap gap-2">
          {renderTags(
            languageOptions.map((l) => l.label),
            tempLanguages,
            setTempLanguages
          )}
        </div>
      </details>

      {/* Country */}
      <details open className="px-2 py-2 border-b border-borderColor">
        <summary className="cursor-pointer text-base font-medium text-white mb-2">
          Country of Origin
        </summary>
        <div className="flex flex-wrap gap-2">
          {renderTags(countryList, tempCountries, setTempCountries)}
        </div>
      </details>

      {/* Duration */}
      <details open className="px-2 py-2 border-b border-borderColor">
        <summary className="cursor-pointer text-base font-medium text-white mb-2">
          Duration
        </summary>

        <div className="mt-3">
          <label
            htmlFor="durationSlider"
            className="block mb-1 text-sm text-gray-300"
          >
            Max Duration: {tempDurationRange} min
          </label>
          <input
            id="durationSlider"
            type="range"
            min={0}
            max={60}
            step={5}
            value={tempDurationRange}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val === 0) {
                setTempDurationRange(5);
                return;
              }
              setTempDurationRange(val);
            }}
            className="w-full accent-primary"
          />
        </div>
      </details>

      {/* Collection */}
      <details open className="px-2 py-2 border-b border-borderColor">
        <summary className="cursor-pointer text-base font-medium text-white mb-2">
          Collection
        </summary>

        <div className="flex flex-col gap-3 mt-2 ml-1">
          <div className="flex items-center gap-3">
            <Checkbox
              id="editorChoice"
              color="amber"
              crossOrigin={undefined}
              className="h-4 w-4"
              ripple={false}
              checked={tempEditorChoice}
              onChange={() => setTempEditorChoice((v) => !v)}
            />
            <label
              htmlFor="editorChoice"
              className="cursor-pointer text-base font-medium text-white select-none"
            >
              Editor's Choice
            </label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="sponsored"
              color="amber"
              crossOrigin={undefined}
              className="h-4 w-4"
              ripple={false}
              checked={tempSponsored}
              onChange={() => setTempSponsored((v) => !v)}
            />
            <label
              htmlFor="sponsored"
              className="cursor-pointer text-base font-medium text-white select-none"
            >
              Sponsored
            </label>
          </div>
        </div>
      </details>

      <div className="p-2 pt-4">
        <Button
          variant="primary"
          className="w-full uppercase font-bold"
          onClick={handleApplyFilters}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="flex justify-between items-center pt-10 pb-3">
        <div className="text-3xl md:text-5xl uppercase font-bebas tracking-wide">
          All Short Films
        </div>
        <button
          onClick={() => setIsFilterDrawerOpen(true)}
          className="md:hidden flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold transition hover:bg-primary/90"
        >
          <FaSlidersH />
          Filter
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-64 bg-[#1f1f1f] rounded-xl p-4 hidden md:block self-start">
          <FilterContent />
        </div>

        <AnimatePresence>
          {isFilterDrawerOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 md:hidden"
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-[#1f1f1f] overflow-y-auto shadow-2xl p-4"
              >
                <FilterContent
                  closeDrawer={() => setIsFilterDrawerOpen(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {isFetching ? (
            Array.from({ length: 8 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))
          ) : movies.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="col-span-full flex flex-col items-center justify-center text-center py-20 text-gray-400 space-y-6"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-primary/30 blur-3xl rounded-full"></div>
                <FaFilm className="relative text-6xl text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white mb-2">
                  No shortfilm Found
                </h2>
                <p className="text-gray-400 max-w-md mx-auto">
                  Try adjusting your filters or check back later for new short
                  films.
                </p>
              </div>
              <Button
                variant="primary"
                className="mt-4"
                onClick={() => navigate(ROUTES.HOME)}
              >
                Go Back Home
              </Button>
            </motion.div>
          ) : (
            movies?.map((movie, index) => (
              <motion.div
                key={index}
                className="relative rounded-xl overflow-hidden group shadow-lg cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                <img
                  src={movie?.banner?.url}
                  alt={movie?.project?.title}
                  loading="lazy"
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  {movie?.project?.genres?.length > 0 ? (
                    movie?.project?.genres
                      ?.slice(0, 1)
                      ?.map((genre, index) =>
                        genre?.logo ? (
                          <img
                            key={index}
                            src={genre.logo}
                            alt={genre.name || `Genre ${index + 1}`}
                            loading="lazy"
                            className="h-10 w-auto object-contain mb-2"
                          />
                        ) : null
                      )
                  ) : (
                    <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                      N/A
                    </p>
                  )}
                  <h3 className="text-lg font-bold leading-tight">
                    {movie?.project?.title}
                  </h3>
                  <p className="text-xs text-gray-300">
                    {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                    {formatDuration(movie?.project?.duration)}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ShortFilms;
