import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useEffect, useState, lazy, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import Spinner from "../../../../Components/common/spinner";
import { ROUTES } from "../../../../router/routes";
import Button from "../../../../Components/common/button";
import { motion } from "framer-motion";
import { FaFilm } from "react-icons/fa";

const BrowseByGenre = () => {
  const [genre, setGenre] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const [genreMovies, setGenreMovies] = useState({});
  const [categoryId, setCategoryId] = useState("");
  const [isFetching, setIsFetching] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const getGenre = async () => {
      try {
        setLoading(true);
        const res = await getAPI(`${APIS.GET_GENRES}?limit=25`);
        const fetchedGenres = res?.data?.data || [];
        setGenre(fetchedGenres);
        setActiveTab(fetchedGenres?.[0]?.name);
        if (fetchedGenres?.length > 0) setCategoryId(fetchedGenres?.[0]._id);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getGenre();
  }, []);

  useEffect(() => {
    const fetchMoviesByCategory = async () => {
      try {
        setIsFetching(true);
        const url = `${APIS.MOVIES_LIST_DATA}?page=0&limit=4&category[]=${categoryId}`;
        const res = await getAPI(url);
        setGenreMovies(res?.data?.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsFetching(false);
      }
    };

    if (categoryId) fetchMoviesByCategory();
  }, [categoryId]);

  if (genre?.length === 0 && genreMovies?.length === 0) return null;

  return (
    <div className="bg-black text-white px-10 py-10 md:py-28 rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl md:text-5xl font-bold font-bebas tracking-wide">
          BROWSE BY GENRE
        </h2>
        <Link
          to={ROUTES.CATEGORIES}
          className="text-primary font-semibold hover:underline"
        >
          Show all
        </Link>
      </div>

      <Tabs
        value={activeTab}
        onChange={(val) => setActiveTab(val)}
        key={activeTab}
      >
        {/* Tabs Header */}
        <TabsHeader
          className="bg-transparent border-b border-gray-700 p-0 overflow-x-auto no-scrollbar rounded-none"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-primary rounded-none shadow-none",
          }}
        >
          {genre?.map((g, index) => (
            <Tab
              key={index}
              value={g.name}
              onClick={() => {
                setActiveTab(g.name);
                setCategoryId(g._id);
              }}
              className={`pb-2 px-2 md:px-6 capitalize whitespace-nowrap text-lg md:text-xl font-semibold transition-colors duration-300 ${
                activeTab === g.name ? "text-white" : "text-paragraphColor"
              }`}
            >
              {g.name}
            </Tab>
          ))}
        </TabsHeader>

        {/* Tabs Body */}
        <TabsBody>
          {genre?.map((g, index) => (
            <TabPanel key={index} value={g.name} className="p-0 mt-6">
              {activeTab === g.name ? (
                isFetching ? (
                  <div className="w-full h-[270px] flex items-center justify-center">
                    <Spinner />
                  </div>
                ) : genreMovies?.length > 0 ? (
                  <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
                    {genreMovies.map((movie, i) => (
                      <div
                        key={i}
                        className="relative flex-shrink-0 w-60 md:w-72 rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                        onClick={() =>
                          navigate(`${ROUTES.BROWSE_MOVIES}/${movie._id}`)
                        }
                      >
                        <img
                          src={movie?.banner?.url}
                          alt={movie?.project?.title || `film-${i}`}
                          loading="lazy"
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-300"></div>
                        <div className="absolute bottom-3 left-4 right-4 z-10">
                          <h3 className="text-lg font-semibold leading-tight truncate">
                            {movie?.project?.title}
                          </h3>
                          <p className="text-sm text-gray-300 mt-1 truncate">
                            {movie?.project?.genres?.[0]?.name || "N/A"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-16 bg-bgGray rounded-2xl shadow-md border border-borderColor">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center"
                    >
                      <FaFilm className="text-5xl text-primary mb-4" />
                      <h3 className="text-2xl font-semibold text-white mb-2">
                        No shortfilm Found
                      </h3>
                      <p className="text-paragraphColor max-w-md mb-6 text-sm md:text-base">
                        Try selecting another genre or check back later for new
                        short films.
                      </p>
                      <Button
                        variant="primary"
                        className="px-8 py-3 text-sm md:text-base rounded-lg"
                        onClick={() => navigate(ROUTES.CATEGORIES)}
                      >
                        Explore All Genres
                      </Button>
                    </motion.div>
                  </div>
                )
              ) : null}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default BrowseByGenre;
