import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import Spinner from "../../../../Components/common/spinner";
import { ROUTES } from "../../../../router/routes";

const BrowseByGenre = () => {
  const [genre, setGenre] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(genre);
  const [genreMovies, setGenreMovies] = useState({});
  const [categoryId, setCategoryId] = useState("");
  const [isFetching, setIsFetching] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const getGenre = async () => {
      try {
        setLoading(true);
        const res = await getAPI(`${APIS.GET_GENRES}?limit=5`);
        const fetchedGenres = res?.data?.data || [];
        setGenre(fetchedGenres);
        setActiveTab(fetchedGenres?.[0]?.name);
        if (fetchedGenres?.length > 0) setCategoryId(fetchedGenres?.[0]._id);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(true);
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

  if (genre?.length === 0) {
    return null;
  }

  return (
    <div className="bg-black text-white p-6">
      <div className="flex items-center justify-between mb-4 py-10 md:py-20">
        <h2 className="text-3xl md:text-5xl font-bold font-bebas">
          BROWSE BY GENRE
        </h2>
        <Link
          to="/categories"
          className="text-primary font-semibold hover:underline"
        >
          Show all
        </Link>
      </div>

      <Tabs
        value={activeTab}
        onChange={(val) => {
          setActiveTab(val);
        }}
        key={activeTab}
      >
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
                className={`pb-2 px-2 capitalize whitespace-nowrap text-xl font-semibold transition-colors duration-300  ${
                  activeTab === g.name ? "text-white" : "text-paragraphColor"
                }`}
              >
                {g.name}
              </Tab>
            );
          })}
        </TabsHeader>

        <TabsBody>
          {genre?.map((g, index) => (
            <TabPanel key={index} value={g.name} className="p-0 mt-6">
              <div className="flex gap-4 overflow-x-auto scrollbar-hide">
                {activeTab === g.name ? (
                  isFetching ? (
                    <div className="w-full h-[270px] flex items-center justify-center">
                      <Spinner />
                    </div>
                  ) : genreMovies?.length > 0 ? (
                    genreMovies?.map((movie, i) => (
                      <div
                        key={i}
                        className="rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
                        // onClick={() =>
                        //   navigate(ROUTES.BROWSE_MOVIES, {
                        //     state: { movie: movie },
                        //   })
                        // }
                        onClick={() => navigate(`/browse/${movie._id}`)}
                      >
                        <img
                          src={movie.banner.url}
                          alt={`film-${i}`}
                          className="w-full h-64 object-cover"
                        />
                      </div>
                    ))
                  ) : (
                    <p className="text-paragraphColor w-full h-[270px] flex items-center justify-center">
                      No film found.
                    </p>
                  )
                ) : null}
              </div>
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default BrowseByGenre;
