import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";

const movieData = [
  { title: "Joker", image: "/images/movies/frame1.png" },
  { title: "Feel the Beat", image: "/images/movies/frame2.png" },
  { title: "Britt-Marie Was Here", image: "/images/movies/frame3.png" },
  { title: "Onward", image: "/images/movies/frame4.png" },
  { title: "Britt-Marie Was Here", image: "/images/movies/frame5.png" },
  { title: "Onward", image: "/images/movies/frame6.png" },
  { title: "Joker", image: "/images/movies/frame7.png" },
  { title: "Feel the Beat", image: "/images/movies/frame8.png" },
  { title: "Britt-Marie Was Here", image: "/images/movies/frame9.png" },
  { title: "Onward", image: "/images/movies/frame10.png" },
  { title: "Feel the Beat", image: "/images/movies/frame11.png" },
  { title: "Joker", image: "/images/movies/frame12.png" },
];

const EditorsChoice = () => {
  const editorsChoice = useSelector(
    (state) => state?.home?.homeData?.editorChoices
  );

  const navigate = useNavigate();

  // const handleThumbnailClick = (data) => {
  //   const selectedVideo = data;
  //   navigate(`/player/${encodeURIComponent(selectedVideo)}`);
  // };

  return (
    <div className="bg-black text-white p-6">
      <div className="flex items-center space-x-4 mb-6">
        <h2 className="text-3xl md:text-5xl font-bold font-bebas">
          EDITOR’S CHOICE
        </h2>
        <img
          src="/images/icons/editorsChoice.png"
          alt="Editors Choice"
          width={50}
          height={50}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {editorsChoice?.map((movie, index) => (
          <div key={index}>
            <img
              src={movie.poster.url}
              alt={movie.project.title}
              className="w-full h-36 object-cover rounded-md cursor-pointer"
              // onClick={() => handleThumbnailClick(movie?.file?.url)}
              onClick={() =>
                navigate(ROUTES.BROWSE_MOVIES, {
                  state: { movie: movie },
                })
              }
            />
            <p className="mt-1 text-sm">{movie.project.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditorsChoice;
