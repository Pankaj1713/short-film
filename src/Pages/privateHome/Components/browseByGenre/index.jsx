import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";

const BrowseByGenre = () => {
  const [genre, setGenre] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(genre);
  const [genreMovies, setGenreMovies] = useState({});
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    const getGenre = async () => {
      try {
        setLoading(true);
        const res = await getAPI(APIS.GET_CATEGORIES);
        const fetchedGenres = res?.data || [];
        setGenre(fetchedGenres);
        setActiveTab(fetchedGenres[0]?.name);
        setCategoryId(fetchedGenres[0]._id);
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
        setLoading(true);
        const url = `${APIS.GENRES_LIST}?category=${categoryId}&page=0&limit=4`;
        const res = await getAPI(url);
        setGenreMovies(res?.data?.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMoviesByCategory();
  }, [activeTab]);

  return (
    <div className="bg-black text-white p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl md:text-5xl font-bold font-bebas">
          BROWSE BY GENRE
        </h2>
        <Link to="#" className="text-primary font-semibold hover:underline">
          Show all
        </Link>
      </div>

      <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
        <TabsHeader
          className="bg-transparent border-b border-gray-700 p-0 overflow-x-auto no-scrollbar rounded-none"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-primary rounded-none shadow-none",
          }}
        >
          {genre?.map((g, index) => {
            return (
              <Tab
                key={index}
                value={g.name}
                onClick={() => {
                  setActiveTab(g.name);
                  setCategoryId(g._id);
                }}
                className={`pb-2 px-2 text-lg font-semibold transition-colors duration-300 ${
                  activeTab === g.name ? "text-white" : "text-paragraphColor"
                }`}
              >
                {g.name}
              </Tab>
            );
          })}
        </TabsHeader>

        <TabsBody>
          <TabPanel className="p-0 mt-6">
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {genreMovies?.length >= 0 ? (
                genreMovies?.map((movie, i) => {
                  return (
                    <div
                      key={i}
                      className="min-w-[180px] h-[270px] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
                    >
                      <img
                        src={movie.banner.url || "/fallback.png"}
                        alt={`movie-${i}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })
              ) : (
                <p className="text-paragraphColor">No movies found.</p>
              )}
            </div>
          </TabPanel>
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default BrowseByGenre;
