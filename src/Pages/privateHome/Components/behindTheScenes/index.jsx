import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment/moment";
import { formatDuration } from "../../../../Utils/utils";
import { Lock } from "lucide-react";
import { toast } from "react-toastify";

export default function BehindTheScenes() {
  const navigate = useNavigate();

  const behindTheScenes = useSelector(
    (state) => state?.home?.homeData?.behindTheScenes
  );
  const profileData = useSelector((state) => state.profile.data);

  if (behindTheScenes?.length === 0) {
    return null;
  }

  const handleThumbnailClick = (videoUrl, movie) => {
    navigate(`/player/${encodeURIComponent(videoUrl)}`, {
      state: { movie },
    });
  };

  return (
    <div className="bg-black text-white p-6">
      <h2 className="text-3xl md:text-5xl font-bold mb-6 font-bebas">
        BEHIND THE SCENE CONTENT
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {behindTheScenes?.map((movie, index) => {
          const isTrial = profileData?.subscription?.trial;

          return (
            <motion.div
              key={index}
              className="relative rounded-xl overflow-hidden group cursor-pointer"
              whileHover={!isTrial ? { scale: 1.05 } : {}}
              transition={{ duration: 0.3 }}
              onClick={() => {
                if (isTrial) {
                  toast.info("Please upgrade your plan to continue");
                  navigate(ROUTES.UPGRADE_PLAN);
                } else {
                  // navigate(`/browse/${movie._id}`);
                  navigate(`/browse/${movie._id}`, {
                    state: { scrollToBTS: true },
                  });
                }
              }}
            >
              {/* Poster Image */}
              <img
                src={movie?.banner?.url}
                alt={movie?.project?.title}
                className={`w-full h-64 object-cover transition-all duration-300 ${
                  isTrial ? "blur-sm brightness-50" : ""
                }`}
              />

              {/* Dark gradient at bottom */}
              {!isTrial && (
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
              )}

              {/* Free Tier Overlay (grey padlock strap) */}
              {isTrial && (
                <div className="absolute inset-0 bg-gray-800/70 backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 z-20">
                  <div className="flex flex-col items-center justify-center">
                    <Lock className="w-10 h-10 text-gray-300 mb-2" />
                    <p className="text-gray-200 font-semibold text-sm uppercase tracking-wide">
                      Subscribe to Unlock
                    </p>
                  </div>
                </div>
              )}

              {/* Movie Info (hidden for free tier) */}
              {!isTrial && (
                <div className="absolute bottom-0 p-4 z-10">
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
                  <h3 className="text-lg font-semibold">
                    {movie?.project?.title}
                  </h3>
                  <p className="text-xs text-white">
                    {moment(movie?.project?.completionDate).format("MMM YYYY")}{" "}
                    • {formatDuration(movie?.project?.duration)}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
