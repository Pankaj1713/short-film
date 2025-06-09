import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { motion } from "framer-motion";
import Spinner from "../../../../Components/common/spinner";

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

  const handleThumbnailClick = (data) => {
    const selectedVideo = data;
    navigate(`/player/${encodeURIComponent(selectedVideo)}`);
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );

  return (
    <div className="bg-secondary text-white px-4 md:px-12 pt-16 md:pt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {searchResults.length > 0 ? (
        searchResults.map((movie, index) => {
          return (
            <motion.div
              key={index}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              onClick={() => handleThumbnailClick(movie?.file?.url)}
            >
              <img
                src={movie.banner?.url}
                alt={movie.banner?.name || "banner"}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
            </motion.div>
          );
        })
      ) : (
        <div className="text-white text-center py-20">
          No results found for <span className="font-semibold">"{query}"</span>
        </div>
      )}
    </div>
  );
};

export default SearchFilms;
