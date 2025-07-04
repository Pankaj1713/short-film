import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import React, { useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import VideoPlayer from "../../../../Components/common/videoPlayer";
import { useNavigate } from "react-router-dom";
import CreditsGrid from "./components/creditsSection";
import { ROUTES } from "../../../../router/routes";
import ProjectOverview from "./components/projectOverview";
import Screenings from "./components/screeningSection";

const categories = [
  { label: "Behind The Scene", value: "0" },
  { label: "Credits", value: "1" },
  { label: "Project Overview", value: "2" },
  { label: "Screenings/Awards", value: "3" },
];

const categoryImages = {
  0: "/images/movie.jpg",
  1: "/images/movie1.jpg",
  2: "/images/movie2.jpg",
  3: "/images/movie3.jpg",
};

const videoSources = [
  { label: "1080p", src: "videos/shortFilm.mp4" },
  { label: "720p", src: "/videos/shortFilm.mp4" },
  { label: "480p", src: "/videos/videoplayback.mp4" },
];

const ShortMovie = ({ selectedMovie }) => {
  const [activeTab, setActiveTab] = useState("0");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleThumbnailClick = () => {
    const selectedVideo = selectedMovie?.behindTheScene?.url;
    navigate(`/player/${encodeURIComponent(selectedVideo)}`);
  };

  return (
    <div className="bg-black text-white px-4 py-6 md:px-10">
      <div className="mb-4">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-bebas">
          About the Film
        </h2>
      </div>

      <Tabs value={activeTab}>
        <TabsHeader
          className="bg-transparent border-b border-borderColor p-0 rounded-none overflow-x-auto no-scrollbar"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-primary rounded-none shadow-none",
          }}
        >
          {categories?.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => {
                setActiveTab(value);
                setIsPlaying(false);
                setIsVideoVisible(false);
              }}
              className={`pb-2 px-3 whitespace-nowrap text-base sm:text-lg font-semibold transition-colors duration-300 ${
                activeTab === value ? "text-white" : "text-paragraphColor"
              }`}
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>

        <TabsBody>
          <TabPanel value={activeTab} className="p-0 mt-4 sm:mt-10">
            {activeTab === "1" ? (
              <CreditsGrid credits={selectedMovie} />
            ) : activeTab === "2" ? (
              <ProjectOverview credits={selectedMovie} />
            ) : activeTab === "3" ? (
              <Screenings credits={selectedMovie} />
            ) : isVideoVisible ? (
              <motion.div
                key="video-player"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.5 },
                }}
                onAnimationComplete={() =>
                  videoRef.current?.requestFullscreen()
                }
              >
                <VideoPlayer videoSources={videoSources} ref={videoRef} />
              </motion.div>
            ) : (
              <div className="flex">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                  <div
                    className="w-full h-full grayscale bg-black/80 cursor-pointer relative"
                    onClick={handleThumbnailClick}
                    // onClick={() =>
                    //   navigate(ROUTES.BROWSE_MOVIES, { state: { movie: item } })
                    // }
                  >
                    <img
                      src={selectedMovie?.banner?.url}
                      alt="Thumbnail"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FaPlay className="text-white text-3xl sm:text-4xl" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabPanel>
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default ShortMovie;
