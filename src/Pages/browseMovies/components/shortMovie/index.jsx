import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { FaPlay, FaSearchPlus } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Lock } from "lucide-react";
import CreditsGrid from "./components/creditsSection";
import ProjectOverview from "./components/projectOverview";
import Screenings from "./components/screeningSection";
import { toast } from "react-toastify";
import { ROUTES } from "../../../../router/routes";

const ShortMovie = forwardRef(({ selectedMovie, forceBTS }, ref) => {
  const [activeTab, setActiveTab] = useState("0");
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const profileData = useSelector((state) => state.profile.data);

  const isVideo = selectedMovie?.behindTheScene?.[0]?.type === "video";
  const isTrial = profileData?.subscription?.trial;
  // 🧩 Build dynamic categories
  const categories = [];
  let index = 0;

  const location = useLocation();

  useEffect(() => {
    if (forceBTS) {
      setActiveTab("0");
    }
  }, [forceBTS]);

  if (selectedMovie?.behindTheScene?.length) {
    categories.push({ label: "Behind The Scene", value: index.toString() });
    index++;
  }

  categories.push({ label: "Credits", value: index.toString() });
  index++;
  categories.push({ label: "Project Overview", value: index.toString() });
  index++;

  if (selectedMovie?.screenings?.length > 0) {
    categories.push({ label: "Screenings/Awards", value: index.toString() });
    index++;
  }

  // ✅ Ensure activeTab is always valid
  useEffect(() => {
    const validValues = categories.map((cat) => cat.value);
    if (!validValues.includes(activeTab)) {
      setActiveTab(categories[0]?.value || "0");
    }
  }, [selectedMovie, activeTab, categories]);

  const handleThumbnailClick = () => {
    if (isTrial) {
      toast.info("Please upgrade your plan to continue");
      navigate(ROUTES.UPGRADE_PLAN);
      return; // stop further execution
    }

    const selectedVideo = selectedMovie?.behindTheScene?.[0]?.url;
    if (selectedVideo) {
      navigate(`/player/${encodeURIComponent(selectedVideo)}`);
    }
  };

  return (
    <div ref={ref} className="bg-black text-white px-4 py-6 md:px-10">
      <div className="mb-4">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-bebas">
          About the Film
        </h2>
      </div>

      <Tabs value={activeTab}>
        {/* 🔹 Tabs Header */}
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

        {/* 🔹 Tabs Body */}
        <TabsBody>
          <TabPanel value={activeTab} className="p-0 mt-4 sm:mt-10">
            {/* 🎬 Behind The Scene Section */}
            {selectedMovie?.behindTheScene?.length && activeTab === "0" ? (
              isVideo ? (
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
                        className="w-full h-full grayscale bg-black/80 relative cursor-pointer"
                        onClick={handleThumbnailClick}
                      >
                        <img
                          src={selectedMovie?.banner?.url}
                          alt="Thumbnail"
                          className={`w-full h-full object-cover ${
                            isTrial ? "blur-sm brightness-50" : ""
                          }`}
                        />

                        {/* ▶️ Play Icon */}
                        {!isTrial && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <FaPlay className="text-white text-3xl sm:text-4xl" />
                          </div>
                        )}

                        {/* 🔒 Lock Overlay for Trial */}
                        {isTrial && (
                          <div className="absolute inset-0 bg-gray-800/70 backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 z-20">
                            <Lock className="w-10 h-10 text-gray-300 mb-2" />
                            <p className="text-gray-200 font-semibold text-sm uppercase tracking-wide">
                              Subscribe to Unlock
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              ) : (
                // 🖼️ Image Grid for BTS
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {selectedMovie?.behindTheScene?.map((img) => (
                    <div
                      key={img._id}
                      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
                      onClick={() => {
                        if (isTrial) {
                          toast.info("Please upgrade your plan to continue");
                          navigate(ROUTES.UPGRADE_PLAN);
                        } else {
                          setSelectedImage(img.url);
                        }
                      }}
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className={`w-full h-40 object-cover transform transition-transform duration-300 ${
                          !isTrial
                            ? "group-hover:scale-110"
                            : "blur-sm brightness-50"
                        }`}
                      />

                      {/* Hover zoom icon for non-trial users */}
                      {!isTrial && (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <FaSearchPlus className="text-white text-xl" />
                        </div>
                      )}

                      {/* 🔒 Lock overlay for trial users */}
                      {isTrial && (
                        <div className="absolute inset-0 bg-gray-800/70 backdrop-blur-sm flex flex-col items-center justify-center text-center gap-2 z-20">
                          <Lock className="w-10 h-10 text-gray-300 mb-2" />
                          <p className="text-gray-200 font-semibold text-sm uppercase tracking-wide">
                            Subscribe to Unlock
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )
            ) : (
              <>
                {/* 🧾 Credits */}
                {activeTab ===
                (selectedMovie?.behindTheScene?.length ? "1" : "0") ? (
                  <CreditsGrid credits={selectedMovie} />
                ) : null}

                {/* 📝 Project Overview */}
                {activeTab ===
                (selectedMovie?.behindTheScene?.length ? "2" : "1") ? (
                  <ProjectOverview credits={selectedMovie} />
                ) : null}

                {/* 🏆 Screenings */}
                {selectedMovie?.screenings?.length > 0 &&
                activeTab ===
                  (selectedMovie?.behindTheScene?.length ? "3" : "2") ? (
                  <Screenings screenings={selectedMovie} />
                ) : null}
              </>
            )}
          </TabPanel>
        </TabsBody>
      </Tabs>

      {/* 🖼️ Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            key={selectedImage}
            src={selectedImage}
            alt="preview"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-xl"
          />
        </div>
      )}
    </div>
  );
});

export default ShortMovie;
