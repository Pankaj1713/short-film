import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";

export default function BehindTheScenes() {
  const navigate = useNavigate();

  const behindTheScenes = useSelector(
    (state) => state?.home?.homeData?.behindTheScenes
  );
  const formatDuration = (durationStr) => {
    if (!durationStr) return "N/A";

    const minutes = parseInt(durationStr.replace(/[^\d]/g, ""), 10);
    if (isNaN(minutes)) return "N/A";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}min`;
  };

  if (behindTheScenes?.length === 0) {
    return null;
  }

  return (
    <div className="bg-black text-white p-6">
      <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
        BEHIND THE SCENE CONTENT
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {behindTheScenes?.map((movie, index) => (
          <motion.div
            key={index}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            onClick={() =>
              navigate(ROUTES.BROWSE_MOVIES, {
                state: { movie: movie },
              })
            }
          >
            <img
              src={movie?.banner?.url}
              alt={movie?.project?.title}
              className="w-full h-64 object-cover cursor-pointer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
            <div className="absolute bottom-0 p-4 z-10">
              {/* <p className="text-sm text-white capitalize w-fit p-2 px-6 bg-gray-500 rounded-md text-center">
                {movie?.project?.genres?.length > 0
                  ? movie?.project?.genres?.map((genre) => genre.name).join(", ")
                  : "N/A"}
              </p> */}
              {movie?.project?.genres?.length > 0 ? (
                movie?.project?.genres
                  ?.slice(0, 1)
                  ?.map((genre, index) =>
                    genre?.logo ? (
                      <img
                        key={index}
                        src={genre.logo}
                        alt={genre.name || `Genre ${index + 1}`}
                        className="h-12 w-30 object-contain rounded"
                      />
                    ) : null
                  )
              ) : (
                <p className="text-sm text-white w-fit capitalize p-2 px-6 bg-gray-500 rounded-md text-center">
                  N/A
                </p>
              )}
              <h3 className="text-lg font-semibold">{movie?.project?.title}</h3>
              <p className="text-xs text-white">
                {movie.year || "2015"} •{" "}
                {formatDuration(movie?.project?.duration)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
