import React, { useEffect, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useLocation, useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";
import { useMovieContext } from "../../Context/MovieContext";
import { useDynamicMetaTags } from "../../Components/common/DynamicMetaTags";
import { useSelector } from "react-redux";
import Button from "../../Components/common/button";
import { ROUTES } from "../../router/routes";
import { useNavigate } from "react-router-dom";

const BrowseMovies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const { updateMovie, clearMovie } = useMovieContext();

  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const token = useSelector((state) => state.auth.token);

  useDynamicMetaTags({ movie: selectedMovie });

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);
      try {
        const res = await getAPI(`${APIS.GET_MOVIES}?_id=${id}`);
        setSelectedMovie(res?.data || null);
      } catch (error) {
        console.error("Error fetching films:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getMovies();
    }
  }, [id]);

  useEffect(() => {
    if (selectedMovie) {
      updateMovie(selectedMovie);
    } else {
      clearMovie();
    }
    return () => {
      clearMovie();
    };
  }, [selectedMovie, updateMovie, clearMovie]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLoginClick = () => {
    navigate(ROUTES.LOGIN, {
      state: { from: { pathname: location.pathname, search: location.search } },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary text-white relative">
      {/* Main Content */}
      <div>
        <Movies movie={selectedMovie} />
        <ShortMovie selectedMovie={selectedMovie} />
        <RelatedFilms selectedMovie={selectedMovie} />
      </div>
    </div>
  );
};

export default BrowseMovies;
