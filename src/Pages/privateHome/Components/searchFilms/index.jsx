import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { motion } from "framer-motion";
import Spinner from "../../../../Components/common/spinner";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import { formatDuration } from "../../../../Utils/utils";

const SearchFilms = () => {
  const location = useLocation();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get("q");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const endpoint = `${APIS.SEARCH}?search=${encodeURIComponent(query)}`;
        const res = await getAPI(endpoint);
        setSearchResults(res?.data || []);
      } catch (err) {
        console.error("Error fetching search results:", err);
      } finally {
        setLoading(false);
      }
    };

    if (query) fetchData();
  }, [query]);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );

  return (
    <div className="bg-secondary text-white min-h-screen  md:px-12 pt-28">
      <div className="px-4md:pt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {searchResults?.length > 0 ? (
          searchResults.map((movie, index) => {
            return (
              <motion.div
                key={index}
                className="relative rounded-xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                // onClick={() =>
                //   navigate(ROUTES.BROWSE_MOVIES, { state: { movie: movie } })
                // }
                onClick={() => navigate(`/browse/${movie._id}`)}
              >
                {/* <img
                src={movie.poster?.url}
                alt={movie.poster?.name || "banner"}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" /> */}
                <img
                  src={movie?.banner?.url}
                  alt={movie?.project?.title}
                  className="w-full h-64 object-cover"
                />
                {/* Top to bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                {/* Text content */}
                <div className="absolute bottom-0 p-4 z-10">
                  {movie?.project?.genres?.length > 0 ? (
                    movie?.project?.genres
                      ?.slice(0, 1)
                      ?.map((genre, index) =>
                        genre?.logo ? (
                          <img
                            key={index}
                            src={genre.logo}
                            alt={genre.name || `Genre ${index + 1}`}
                            className="h-12 w-30 object-contain rounded"
                          />
                        ) : null
                      )
                  ) : (
                    <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                      N/A
                    </p>
                  )}
                  <h3 className="text-lg font-semibold">
                    {movie?.project?.title}
                  </h3>
                  <p className="text-xs text-white">
                    {moment(movie?.project?.releaseDate).format("MMM YYYY")} •{" "}
                    {formatDuration(movie?.project?.duration)}
                  </p>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="text-white text-center py-20">
            No results found for{" "}
            <span className="font-semibold">"{query}"</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilms;
