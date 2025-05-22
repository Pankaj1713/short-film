import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import VideoPlayer from "../../../../Components/common/videoPlayer";

const categories = [
  { label: "Behind The Scene", value: "0" },
  { label: "Credits", value: "1" },
  { label: "Specification", value: "2" },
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

const ShortMovie = () => {
  const [activeTab, setActiveTab] = useState("0");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const videoRef = useRef(null);

  const poster = "https://files.vidstack.io/sprite-fight/poster.webp";

  // const handleThumbnailClick = () => {
  //   setIsPlaying(true);
  //   setIsVideoVisible(true);
  //   setTimeout(() => {
  //     videoRef.current?.playVideo();
  //     videoRef.current?.requestFullscreen();
  //   }, 100);
  // };
  const handleThumbnailClick = () => {
    setIsPlaying(true);
    setIsVideoVisible(true);

    setTimeout(() => {
      videoRef.current?.playVideo();

      videoRef.current?.requestFullscreen();

      if (window.innerWidth <= 768 && screen.orientation?.lock) {
        screen.orientation.lock("landscape").catch((err) => {
          console.warn("Orientation lock failed:", err);
        });
      }
    }, 100);
  };

  return (
    <div className="bg-black text-white px-4 py-6 md:px-10">
      <div className="mb-4">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-bebas">
          About Short Movie
        </h2>
      </div>

      <Tabs value={activeTab}>
        <TabsHeader
          className="bg-transparent border-b border-gray-700 p-0 rounded-none overflow-x-auto no-scrollbar"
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
                setIsPlaying(false);
                setIsVideoVisible(false); // Reset visibility when tab changes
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
          <TabPanel value={activeTab} className="p-0 mt-4 sm:mt-6">
            {isVideoVisible ? (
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
              <div className="flex justify-center">
                <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden">
                  <div
                    className="w-full h-full grayscale bg-black/80 cursor-pointer relative"
                    onClick={handleThumbnailClick}
                  >
                    <img
                      src={categoryImages[activeTab]}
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
