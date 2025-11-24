import React, { useEffect, useRef, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useLocation, useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";
import { Helmet } from "react-helmet-async";

const BrowseMovies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  const { id } = useParams();

  const location = useLocation();
  const btsRef = useRef(null);

  useEffect(() => {
    if (location.state?.scrollToBTS && btsRef.current) {
      setTimeout(() => {
        btsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 400); // wait for tabs mount
    }
  }, [location.state]);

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
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <Spinner />
      </div>
    );
  }

  const pageTitle = selectedMovie?.project?.title
    ? `${selectedMovie.project.title} – The Short Film Show`
    : "The Short Film Show";
  console.log({ selectedMovie });
  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>

        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </Helmet>

      <div className="bg-secondary text-white relative">
        <Movies movie={selectedMovie} />
        <ShortMovie selectedMovie={selectedMovie} ref={btsRef} />
        <RelatedFilms selectedMovie={selectedMovie} />
      </div>
    </>
  );
};

export default BrowseMovies;
