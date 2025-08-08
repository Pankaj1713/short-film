import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaCirclePlay } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import moment from "moment";
import { formatDuration } from "../../../../Utils/utils";
import Hls from "hls.js";

const WatchMovie = () => {
  const [showVideo, setShowVideo] = useState(false);
  const location = useLocation();
  const data = location.state;
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    let hls;

    const timeoutId = setTimeout(() => {
      if (data?.trailer?.url && video) {
        setShowVideo(true);

        if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(data.trailer.url);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {});
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = data.trailer.url;
          video.play().catch(() => {});
        }
      }
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      if (hls) hls.destroy();
    };
  }, [data?.trailer?.url]);

  const handleThumbnailClick = (data) => {
    const selectedVideo = data;
    navigate(`/player/${encodeURIComponent(selectedVideo)}`);
  };

  return (
    <div className=" bg-secondary text-white">
      <div className="relative w-full h-screen overflow-hidden text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={data?.banner?.url}
            alt="Movie Banner"
            className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-1000 ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
          />

          {data?.trailer?.url && (
            <video
              ref={videoRef}
              className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-1000 ${
                showVideo ? "opacity-100" : "opacity-0"
              }`}
              muted
              loop
              playsInline
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">
          <h1 className="text-4xl md:text-6xl font-extrabold font-bebas leading-tight drop-shadow-lg">
            {data?.project?.title}
          </h1>

          <div className="flex gap-4 text-sm mt-4 opacity-80">
            <span className="capitalize">
              {data?.project?.genres?.length
                ? data?.project?.genres?.map((g) => g?.name).join(", ")
                : "N/A"}
            </span>
            <span>•</span>
            <span>{moment(data?.updatedAt).format("YYYY")}</span>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-4 items-center ">
            <button
              className="flex items-center gap-2 px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition"
              onClick={() => handleThumbnailClick(data?.file?.url)}
            >
              <FaCirclePlay /> Watch
            </button>
            <button
              className="px-6 py-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-md transition backdrop-blur-md"
              onClick={() => handleThumbnailClick(data?.trailer?.url)}
            >
              Trailer
            </button>

            <button className="p-3 rounded-md bg-white/20 hover:bg-white/30 transition border border-white/30">
              <FaRegHeart />
            </button>
          </div>

          <div className="mt-6 text-sm flex items-center gap-4">
            By <span>{data?.project?.directors?.map((d) => d.name)}</span>
            <span>|</span>
            <span>{formatDuration(data?.project?.duration)}</span>
          </div>

          <p className="mt-4 max-w-lg line-clamp-5 leading-relaxed">
            {data?.project?.synopsis}
          </p>
        </div>
      </div>
      <div className="py-10 px-10 md:px-20">
        <h2 className="uppercase text-3xl md:text-5xl font-bebas mb-6">
          Meet the Filmmaker
        </h2>

        <div className="bg-bgGray rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-start gap-6">
          <img
            src={
              data?.project?.directors?.find((d) => d?.image)
                ? data.project.directors.find((d) => d.image).image
                : "images/profileImage.png"
            }
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />

          <div className="flex-1">
            <Link to={ROUTES.ABOUT_AUTHOR} className="mb-2">
              {/* <h3 className="text-lg font-bold w-fit border-b mb-[1px]">
                {data?.project?.directors?.map((d) => d)}
              </h3>
              <p className="text-sm ">
                Joined on {moment(data?.userId?.createdAt).format("YYYY")}
              </p> */}
              <h3 className="text-lg font-bold w-fit border-b mb-[1px]">
                {data?.project?.directors?.map((d) => d.name)}
              </h3>
              <p className="text-sm">
                Joined {moment(data?.userId?.createdAt).format("YYYY")}
              </p>
            </Link>

            <p className="text-sm leading-relaxed text-paragraphColor mb-4">
              {data?.project?.directors?.length
                ? data?.project?.directors?.map((d) => d.bio).join(", ")
                : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchMovie;
