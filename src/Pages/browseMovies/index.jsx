import React, { useEffect, useState } from "react";
import Movies from "./components/movies";
import ShortMovie from "./components/shortMovie";
import RelatedFilms from "./components/relatedFilms";
import { useParams } from "react-router-dom";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import Spinner from "../../Components/common/spinner";
import { useMovieContext } from "../../Context/MovieContext";
import { useDynamicMetaTags } from "../../Components/common/DynamicMetaTags";

const BrowseMovies = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(false);
    const { updateMovie, clearMovie } = useMovieContext();

    const { id } = useParams();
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
