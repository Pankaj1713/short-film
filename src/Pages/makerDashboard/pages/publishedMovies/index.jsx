import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import Spinner from "../../../../Components/common/spinner";
import { formatDuration } from "../../../../Utils/utils";
import { FaFilm } from "react-icons/fa";
import Button from "../../../../Components/common/button";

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
            published films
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
                  onClick={() => navigate(`/browse/${movie._id}`)}
                >
                  <img
                    src={movie?.banner?.url}
                    alt={movie?.banner?.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-transparent" />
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
            <div className="flex flex-col items-center justify-center text-center py-16 bg-bgGray rounded-2xl">
              <FaFilm className="text-5xl text-primary mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-3">
                No shortfilm Found
              </h3>
              <p className="text-gray-500 max-w-md mb-6">
                Try uploading your first film or explore new genres to get
                started.
              </p>
              <Button
                variant="primary"
                onClick={() => navigate(ROUTES.CATEGORIES)}
              >
                Explore All Genres
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublishedMovies;
