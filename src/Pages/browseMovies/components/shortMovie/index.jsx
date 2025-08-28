import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import React, { useEffect, useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CreditsGrid from "./components/creditsSection";
import ProjectOverview from "./components/projectOverview";
import Screenings from "./components/screeningSection";

const ShortMovie = ({ selectedMovie }) => {
  const [activeTab, setActiveTab] = useState("0");
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const categories = [
    ...(selectedMovie?.behindTheScene
      ? [{ label: "Behind The Scene", value: "0" }]
      : []),
    { label: "Credits", value: selectedMovie?.behindTheScene ? "1" : "0" },
    {
      label: "Project Overview",
      value: selectedMovie?.behindTheScene ? "2" : "1",
    },
    {
      label: "Screenings/Awards",
      value: selectedMovie?.behindTheScene ? "3" : "2",
    },
  ];

  useEffect(() => {
    const validValues = categories.map((cat) => cat.value);
    if (!validValues.includes(activeTab)) {
      setActiveTab(categories[0]?.value || "0");
    }
  }, [selectedMovie, activeTab, categories]);

  const handleThumbnailClick = () => {
    const selectedVideo = selectedMovie?.behindTheScene?.url;
    if (selectedVideo) {
      navigate(`/player/${encodeURIComponent(selectedVideo)}`);
    }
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
          {categories.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => {
                setActiveTab(value);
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
            {selectedMovie?.behindTheScene && activeTab === "0" ? (
              isVideoVisible ? (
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
                />
              ) : (
                <div className="flex">
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                    <div
                      className="w-full h-full grayscale bg-black/80 cursor-pointer relative"
                      onClick={handleThumbnailClick}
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
              )
            ) : activeTab === (selectedMovie?.behindTheScene ? "1" : "0") ? (
              <CreditsGrid credits={selectedMovie} />
            ) : activeTab === (selectedMovie?.behindTheScene ? "2" : "1") ? (
              <ProjectOverview credits={selectedMovie} />
            ) : activeTab === (selectedMovie?.behindTheScene ? "3" : "2") ? (
              <Screenings screenings={selectedMovie} />
            ) : null}
          </TabPanel>
        </TabsBody>
      </Tabs>
    </div>
  );
};

export default ShortMovie;
