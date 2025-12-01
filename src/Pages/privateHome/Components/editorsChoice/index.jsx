import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";

const EditorsChoice = () => {
  const editorsChoice = useSelector(
    (state) => state?.home?.homeData?.editorChoices
  );

  const navigate = useNavigate();

  if (editorsChoice?.length === 0) {
    return null;
  }

  return (
    <div className="bg-black text-white px-10 py-10 md:py-28">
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
              src={movie.banner.url}
              alt={movie.project.title}
              className="w-full h-36 object-cover rounded-md cursor-pointer"
              // onClick={() =>
              //   navigate(ROUTES.BROWSE_MOVIES, {
              //     state: { movie: movie },
              //   })
              // }
              onClick={() => navigate(`/browse/${movie._id}`)}
            />
            <p className="mt-1 text-sm">{movie.project.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditorsChoice;
