import React, { useEffect, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";
import { useMovieContext } from "../../Context/MovieContext";

const BrowseMovies = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(false);
    const { updateMovie, clearMovie } = useMovieContext();

    const { id } = useParams();

    console.log("Browse Movies");

    // Use dynamic meta tags with movie data
    // useDynamicMetaTags({ movie: selectedMovie });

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

    // Update movie context when selectedMovie changes
    useEffect(() => {
        if (selectedMovie) {
            updateMovie(selectedMovie);
        } else {
            clearMovie();
        }
        
        // Cleanup when component unmounts
        return () => {
            clearMovie();
        };
    }, [selectedMovie, updateMovie, clearMovie]);

    console.log("SelectedMovie", selectedMovie);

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
            <Movies movie={selectedMovie} />
            <ShortMovie selectedMovie={selectedMovie} />
            <RelatedFilms selectedMovie={selectedMovie} />
        </div>
    );
};

export default BrowseMovies;
