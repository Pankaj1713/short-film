// import React, { useEffect, useState } from "react";
// import Movies from "./components/movies";
// import ShortMovie from "./components/shortMovie";
// import RelatedFilms from "./components/relatedFilms";
// import { useParams } from "react-router-dom";
// import { APIS } from "../../api/endPoints";
// import { getAPI } from "../../api/services";
// import Spinner from "../../Components/common/spinner";
// import { useMovieContext } from "../../Context/MovieContext";
// import { useDynamicMetaTags } from "../../Components/common/DynamicMetaTags";

// const BrowseMovies = () => {
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const { updateMovie, clearMovie } = useMovieContext();

//   const { id } = useParams();

//   useDynamicMetaTags({ movie: selectedMovie });

//   useEffect(() => {
//     const getMovies = async () => {
//       setLoading(true);
//       try {
//         const res = await getAPI(`${APIS.GET_MOVIES}?_id=${id}`);
//         setSelectedMovie(res?.data || null);
//       } catch (error) {
//         console.error("Error fetching films:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//       getMovies();
//     }
//   }, [id]);

//   useEffect(() => {
//     if (selectedMovie) {
//       updateMovie(selectedMovie);
//     } else {
//       clearMovie();
//     }
//     return () => {
//       clearMovie();
//     };
//   }, [selectedMovie, updateMovie, clearMovie]);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex justify-center items-center bg-black">
//         <Spinner />
//       </div>
//     );
//   }

//   return (
//     <div className="bg-secondary text-white relative">
//       {/* Main Content */}
//       <div>
//         <Movies movie={selectedMovie} />
//         <ShortMovie selectedMovie={selectedMovie} />
//         <RelatedFilms selectedMovie={selectedMovie} />
//       </div>
//     </div>
//   );
// };

// export default BrowseMovies;

import React, { useEffect, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";
import { useMovieContext } from "../../Context/MovieContext";
import { Helmet } from "react-helmet-async"; // ⭐ Added

const BrowseMovies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const { updateMovie, clearMovie } = useMovieContext();

  const { id } = useParams();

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

    if (id) getMovies();
  }, [id]);

  useEffect(() => {
    if (selectedMovie) {
      updateMovie(selectedMovie);
    } else {
      clearMovie();
    }
    return () => clearMovie();
  }, [selectedMovie, updateMovie, clearMovie]);
  console.log({ selectedMovie });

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

  // ⭐ Dynamic meta values
  const title =
    selectedMovie?.project?.title || "The Short Film Show – Browse Films";

  const description =
    selectedMovie?.project?.synopsis ||
    "Discover outstanding short films from around the world.";

  const image =
    selectedMovie?.banner?.url ||
    selectedMovie?.poster?.url ||
    "https://theshortfilmshowcase.com/Logo.png";

  const url = typeof window !== "undefined" ? window.location.href : "";

  return (
    <>
      {/* ⭐ Dynamic META TAGS */}
      {selectedMovie && (
        <Helmet>
          <title>{title}</title>

          {/* Basic SEO */}
          <meta name="description" content={description} />

          {/* Open Graph */}
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={image} />
          <meta property="og:url" content={url} />
          <meta property="og:type" content="website" />

          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={image} />
        </Helmet>
      )}

      <div className="bg-secondary text-white relative">
        <Movies movie={selectedMovie} />
        <ShortMovie selectedMovie={selectedMovie} />
        <RelatedFilms selectedMovie={selectedMovie} />
      </div>
    </>
  );
};

export default BrowseMovies;
