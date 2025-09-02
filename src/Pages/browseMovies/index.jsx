import React, { useEffect, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useLocation, useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";

const BrowseMovies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const movie = location?.state?.movie;
  console.log({ movie });

  const { id } = useParams();

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);
      try {
        const res = await getAPI(`${APIS.GET_MOVIES}?_id=${id}`);
        const movies = res?.data || [];
        setSelectedMovie(movies);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      getMovies();
    }
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary text-white">
      <Movies movie={id ? selectedMovie : movie} />
      <ShortMovie selectedMovie={id ? selectedMovie : movie} />
      <RelatedFilms selectedMovie={id ? selectedMovie : movie} />
    </div>
  );
};

export default BrowseMovies;
