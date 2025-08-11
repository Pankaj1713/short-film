import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import Spinner from "../../../../Components/common/spinner";
import { formatDuration } from "../../../../Utils/utils";

const PublishedMovies = ({ uploadsData, isLoading }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="py-10 bg-black text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="text-3xl md:text-5xl font-bold font-bebas">
            published movies
          </div>
        </div>
        <div>
          {uploadsData && uploadsData?.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {uploadsData?.map((movie, index) => (
                <motion.div
                  key={index}
                  className="relative rounded-xl overflow-hidden cursor-pointer group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() =>
                    navigate(ROUTES.WATCH_MOVIES, { state: movie })
                  }
                >
                  <img
                    src={movie?.banner?.url}
                    alt={movie?.banner?.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
                  <div className="absolute bottom-0 p-4 z-10">
                    {/* <p className="text-sm text-white w-fit p-2 px-6 bg-gray-500 rounded-md text-center capitalize">
                      {movie?.project?.genres?.length
                        ? movie?.project?.genres
                            ?.map((genre) => genre?.name)
                            .join(", ")
                        : "NA"}
                    </p> */}
                    {movie?.project?.genres?.length > 0 ? (
                      movie?.project?.genres?.map((genre, index) =>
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

                    <h3 className="text-lg font-semibold">{movie.title}</h3>
                    <p className="text-xs text-white">
                      {moment(movie.createdAt).format("YYYY")} •{" "}
                      {formatDuration(movie?.project?.duration) || "2h 5min"}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 text-lg py-10">
              No movies found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublishedMovies;
