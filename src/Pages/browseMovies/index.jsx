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
import { useSelector } from "react-redux";
import LoginModal from "../../Components/common/modal/loginModal";
import Button from "../../Components/common/button";
import { ROUTES } from "../../router/routes";
import { useNavigate } from "react-router-dom";

const BrowseMovies = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const { updateMovie, clearMovie } = useMovieContext();

    const { id } = useParams();
    const navigate = useNavigate();
    const token = useSelector((state) => state.auth.token);
    const isAuthenticated = !!token;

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
        setShowLoginModal(true);
    };

    const handleCloseModal = () => {
        setShowLoginModal(false);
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
            {/* Freeze Screen Overlay - Only show when not authenticated */}
            {!isAuthenticated && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 flex items-center justify-center">
                    <div className="text-center text-white max-w-md mx-4">
                        <h2 className="text-3xl font-bold mb-4">Sign in to continue watching</h2>
                        <p className="text-lg mb-6 text-gray-300">
                            Access this amazing content and more by signing in to your account.
                        </p>
                        <div className="space-y-3">
                            <Button 
                                variant="primary" 
                                onClick={handleLoginClick}
                                className="w-full py-3 text-lg"
                            >
                                Sign In
                            </Button>
                            <Button 
                                variant="secondary" 
                                onClick={() => navigate(ROUTES.REGISTER)}
                                className="w-full py-3 text-lg"
                            >
                                Create Account
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className={!isAuthenticated ? "pointer-events-none opacity-50" : ""}>
                <Movies movie={selectedMovie} />
                <ShortMovie selectedMovie={selectedMovie} />
                <RelatedFilms selectedMovie={selectedMovie} />
            </div>

            {/* Login Modal */}
            {showLoginModal && (
                <LoginModal 
                    isOpen={showLoginModal} 
                    onClose={handleCloseModal}
                    redirectPath={`/browse/${id}`}
                />
            )}
        </div>
    );
};

export default BrowseMovies;
