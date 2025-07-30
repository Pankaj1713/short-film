// import { useEffect, useRef, useState } from "react";
// import Plyr from "plyr";
// import Hls from "hls.js";
// import "plyr/dist/plyr.css";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { getAPI, putAPI } from "../../../api/services";
// import { APIS } from "../../../api/endPoints";
// import { motion } from "framer-motion";
// import { FaArrowLeft } from "react-icons/fa6";

// export default function VideoPlayer() {
//   const videoRef = useRef(null);
//   const playerRef = useRef(null);
//   const hlsRef = useRef(null);
//   const currentTimeRef = useRef(null);
//   const { videoId } = useParams();
//   const [profileData, setProfileData] = useState(null);
//   const location = useLocation();
//   const movie = location.state?.movie;
//   const poster = movie?.banner?.url;
//   const navigate = useNavigate();

//   useEffect(() => {
//     const getProfileData = async () => {
//       try {
//         const response = await getAPI(APIS.PROFILE);
//         setProfileData(
//           response?.data?.subscription?.subscriptionId?.resolution
//         );
//       } catch (error) {
//         console.error("Error fetching profile data:", error);
//       }
//     };
//     getProfileData();
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(async () => {
//       try {
//         const player = playerRef.current;
//         if (!player) return;

//         const newTime = Math.floor(player.currentTime);
//         const totalTime = Math.floor(player.duration);

//         if (currentTimeRef.current !== newTime) {
//           currentTimeRef.current = newTime;
//           await putAPI(APIS.UPDATE_MOVIE_TIME, {
//             uploadId: movie._id,
//             timeStampInMin: Math.floor(newTime / 60),
//             isComplete: totalTime === newTime,
//           });
//         }
//       } catch (error) {
//         console.error("Error updating movie time:", error);
//       }
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     if (!profileData) return;

//     const video = videoRef.current;
//     if (!video) return;

//     const source = decodeURIComponent(videoId);
//     const defaultOptions = {
//       controls: [
//         "play-large",
//         "rewind",
//         "play",
//         "fast-forward",
//         "progress",
//         "current-time",
//         "duration",
//         "mute",
//         "volume",
//         "captions",
//         "settings",
//         "fullscreen",
//       ],
//     };

//     const updateQuality = (newQuality) => {
//       if (hlsRef.current) {
//         if (newQuality === 0) {
//           hlsRef.current.currentLevel = -1;
//         } else {
//           const levelIndex = hlsRef.current.levels.findIndex(
//             (level) => level.height === newQuality
//           );
//           if (levelIndex !== -1) {
//             hlsRef.current.currentLevel = levelIndex;
//           }
//         }
//       }
//     };

//     if (Hls.isSupported()) {
//       hlsRef.current = new Hls();
//       hlsRef.current.loadSource(source);

//       hlsRef.current.attachMedia(video);

//       hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
//         const profileQualities = (profileData || []).map((res) =>
//           parseInt(res.replace("p", ""))
//         );

//         defaultOptions.quality = {
//           default: profileQualities.includes(720) ? 720 : 0,
//           options: profileQualities,
//           forced: true,
//           onChange: updateQuality,
//         };

//         defaultOptions.i18n = {
//           qualityLabel: {
//             0: "Auto",
//           },
//         };

//         playerRef.current = new Plyr(video, defaultOptions);

//         // Seek to saved time if available
//         const startTimeInSeconds = (movie?.minutesCovered || 0) * 60;

//         // Wait until metadata is loaded
//         video.addEventListener("loadedmetadata", () => {
//           if (startTimeInSeconds > 0 && startTimeInSeconds < video.duration) {
//             video.currentTime = startTimeInSeconds;
//           }
//           playerRef.current.play().catch((err) => {
//             console.warn("Autoplay failed:", err);
//           });
//         });

//         hlsRef.current.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
//           const span = document.querySelector(
//             ".plyr__menu__container [data-plyr='quality'][value='0'] span"
//           );
//           if (span && hlsRef.current.autoLevelEnabled) {
//             span.innerHTML = `AUTO (${
//               hlsRef.current.levels[data.level].height
//             }p)`;
//           } else if (span) {
//             span.innerHTML = "AUTO";
//           }
//         });
//       });

//       hlsRef.current.on(Hls.Events.ERROR, (event, data) => {
//         if (data.fatal) {
//           switch (data.type) {
//             case Hls.ErrorTypes.NETWORK_ERROR:
//               hlsRef.current?.destroy();
//               hlsRef.current = new Hls();
//               hlsRef.current.loadSource(source);
//               hlsRef.current.attachMedia(video);
//               break;
//             case Hls.ErrorTypes.MEDIA_ERROR:
//               hlsRef.current?.recoverMediaError();
//               break;
//             default:
//               hlsRef.current?.destroy();
//               break;
//           }
//         }
//       });
//     } else {
//       video.src = source;
//       playerRef.current = new Plyr(video, defaultOptions);
//       playerRef.current.play().catch((err) => {
//         console.warn("Autoplay failed:", err);
//       });
//     }

//     return () => {
//       playerRef.current?.destroy();
//       playerRef.current = null;
//       hlsRef.current?.destroy();
//       hlsRef.current = null;
//     };
//   }, [videoId, profileData]);

//   return (
//     <motion.div
//       className="relative h-screen bg-black"
//       initial={{ opacity: 0, y: 30, scale: 0.95 }}
//       animate={{ opacity: 1, y: 0, scale: 1 }}
//       exit={{ opacity: 0, y: 30, scale: 0.95 }}
//       transition={{ duration: 0.5, ease: "easeInOut" }}
//     >
//       <button
//         onClick={() => navigate(-1)}
//         className="absolute top-4 left-4 z-50 text-white hover:bg-opacity-80 transition"
//       >
//         <FaArrowLeft size={24} />
//       </button>

//       {/* --- Video element goes here --- */}
//       <div className="absolute inset-0 bg-black">
//         <video
//           ref={videoRef}
//           controls
//           crossOrigin="anonymous"
//           preload="metadata"
//           playsInline
//           className="w-full"
//           autoPlay
//           poster={poster}
//         >
//           <track kind="subtitles" src="" srcLang="en" label="English" default />
//         </video>
//       </div>
//     </motion.div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getAPI, putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import Spinner from "../spinner";

const restartButton = document.createElement("button");
restartButton.className = "plyr__control plyr__control--restart";
restartButton.setAttribute("type", "button");
restartButton.innerHTML = `<img src="/restart.svg" alt="Restart" width="20" />`;

restartButton.addEventListener("click", () => {
  playerRef.current.currentTime = 0;
});

const controlsBar = document.querySelector(".plyr__controls");
if (controlsBar)
  controlsBar.insertBefore(restartButton, controlsBar.firstChild);

const defaultOptions = {
  controls: [
    "restart",
    "play-large",
    "rewind",
    "play",
    "fast-forward",
    "progress",
    "current-time",
    "duration",
    "mute",
    "volume",
    "captions",
    "settings",
    "fullscreen",
  ],
  seekTime: 10,
};

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const hlsRef = useRef(null);
  const currentTimeRef = useRef(null);
  const { videoId } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [videoLoading, setVideoLoading] = useState(true);
  const [plyrLoaded, setPlyrLoaded] = useState(false);
  const location = useLocation();
  const movie = location.state?.movie;
  const poster = movie?.banner?.url;
  const navigate = useNavigate();

  // Load Plyr from CDN
  useEffect(() => {
    const loadPlyr = async () => {
      // Load CSS
      if (!document.querySelector('link[href*="plyr"]')) {
        const cssLink = document.createElement("link");
        cssLink.rel = "stylesheet";
        cssLink.href = "https://cdn.plyr.io/3.7.8/plyr.css";
        document.head.appendChild(cssLink);
      }

      // Load JS and HLS
      if (!window.Plyr || !window.Hls) {
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        try {
          if (!window.Plyr) {
            await loadScript("https://cdn.plyr.io/3.7.8/plyr.polyfilled.js");
          }
          if (!window.Hls) {
            await loadScript("https://cdn.jsdelivr.net/npm/hls.js@latest");
          }
          setPlyrLoaded(true);
        } catch (error) {
          console.error("Failed to load Plyr or HLS:", error);
        }
      } else {
        setPlyrLoaded(true);
      }
    };

    loadPlyr();
  }, []);

  // Add custom styles for all icons
  useEffect(() => {
    if (!plyrLoaded) return;

    const style = document.createElement("style");
    style.id = "plyr-custom-icons";
    style.textContent = `
      .plyr__control svg, .plyr__control use {
        display: none !important;
      }
  
      .plyr__control[data-plyr="play"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/play.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="play"][aria-pressed="true"]::after {
        background-image: url('/pause.svg');
      }
  
      .plyr__control[data-plyr="rewind"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/rewind.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="fast-forward"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/forward.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="mute"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/volume.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="mute"][aria-pressed="true"]::after {
        background-image: url('/mute.svg');
      }
  

      .plyr__control[data-plyr="captions"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/captions.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
      
      .plyr__control[data-plyr="captions"][aria-pressed="true"]::after {
        background-image: url('/captions-on.svg'); 
      }
      
  
      .plyr__control[data-plyr="settings"]:not(.plyr__menu__container *)::after {

        content: '';
        width: 20px;
        height: 20px;
        background: url('/settings.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="fullscreen"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/fullscreen.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
  
      .plyr__control[data-plyr="fullscreen"][aria-pressed="true"]::after {
        background-image: url('/exit-fullscreen.svg');
      }

      .plyr__progress--buffer,
        .plyr__spinner {
         display: none !important;
        }

      .plyr__progress--played,
      .plyr__volume--display {
        background: #ff6b6b !important;
      }

      .plyr__control--overlaid {
        background-color: transparent !important;
        box-shadow: none !important;
      }
      
      .plyr__control--overlaid svg {
        display: none !important;
      }
      
      .plyr__control--overlaid::after {
        content: '';
        display: block;
        width: 30px;
        height: 30px;
        background: url('/play.svg') no-repeat center;
        background-size: contain;
      }
      .plyr__control[data-plyr="restart"]::after {
        content: '';
        width: 20px;
        height: 20px;
        background: url('/replay.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }      

    `;

    if (!document.getElementById("plyr-custom-icons")) {
      document.head.appendChild(style);
    }

    return () => {
      const customStyles = document.getElementById("plyr-custom-icons");
      if (customStyles) customStyles.remove();
    };
  }, [plyrLoaded]);

  // Fetch profile resolution permissions
  useEffect(() => {
    const getProfileData = async () => {
      try {
        const response = await getAPI(APIS.PROFILE);
        setProfileData(
          response?.data?.subscription?.subscriptionId?.resolution
        );
      } catch (error) {
        console.error("Error fetching profile data:", error);
      }
    };
    getProfileData();
  }, []);

  // Track progress every 5 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const player = playerRef.current;
        if (!player) return;

        const newTime = Math.floor(player.currentTime);
        const totalTime = Math.floor(player.duration);

        if (currentTimeRef.current !== newTime) {
          currentTimeRef.current = newTime;
          await putAPI(APIS.UPDATE_MOVIE_TIME, {
            uploadId: movie._id,
            timeStampInMin: Math.floor(newTime / 60),
            isComplete: totalTime === newTime,
          });
        }
      } catch (error) {
        console.error("Error updating movie time:", error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [movie]);

  // Setup Plyr + HLS
  useEffect(() => {
    if (!profileData || !plyrLoaded) return;

    const video = videoRef.current;
    if (!video) return;

    const source = decodeURIComponent(videoId);
    const Hls = window.Hls;
    const Plyr = window.Plyr;

    const updateQuality = (newQuality) => {
      if (hlsRef.current) {
        if (newQuality === 0) {
          hlsRef.current.currentLevel = -1;
        } else {
          const levelIndex = hlsRef.current.levels.findIndex(
            (level) => level.height === newQuality
          );
          if (levelIndex !== -1) {
            hlsRef.current.currentLevel = levelIndex;
          }
        }
      }
    };

    // Setup HLS
    if (Hls.isSupported()) {
      hlsRef.current = new Hls();
      hlsRef.current.loadSource(source);
      hlsRef.current.attachMedia(video);

      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        const profileQualities = (profileData || []).map((res) =>
          Number.parseInt(res.replace("p", ""))
        );

        const options = {
          ...defaultOptions,
          quality: {
            default: profileQualities.includes(720) ? 720 : 0,
            options: profileQualities,
            forced: true,
            onChange: updateQuality,
          },
          i18n: {
            qualityLabel: {
              0: "Auto",
            },
          },
        };

        playerRef.current = new Plyr(video, options);

        // Start from saved time
        const startTimeInSeconds = (movie?.minutesCovered || 0) * 60;
        video.addEventListener("loadedmetadata", () => {
          if (startTimeInSeconds > 0 && startTimeInSeconds < video.duration) {
            video.currentTime = startTimeInSeconds;
          }
          playerRef.current.play().catch((err) => {
            console.warn("Autoplay failed:", err);
          });
        });

        // Video is now loaded
        video.addEventListener("loadeddata", () => {
          setVideoLoading(false);
        });

        // Update Auto quality label
        hlsRef.current.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
          const span = document.querySelector(
            ".plyr__menu__container [data-plyr='quality'][value='0'] span"
          );
          if (span && hlsRef.current.autoLevelEnabled) {
            span.innerHTML = `AUTO (${
              hlsRef.current.levels[data.level].height
            }p)`;
          } else if (span) {
            span.innerHTML = "AUTO";
          }
        });
      });

      hlsRef.current.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hlsRef.current?.destroy();
              hlsRef.current = new Hls();
              hlsRef.current.loadSource(source);
              hlsRef.current.attachMedia(video);
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hlsRef.current?.recoverMediaError();
              break;
            default:
              hlsRef.current?.destroy();
              break;
          }
        }
      });
    } else {
      video.src = source;
      playerRef.current = new Plyr(video, defaultOptions);
      playerRef.current.play().catch((err) => {
        console.warn("Autoplay failed:", err);
      });
      video.addEventListener("loadeddata", () => {
        setVideoLoading(false);
      });
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [videoId, profileData, plyrLoaded, movie]);

  return (
    <motion.div
      className="relative h-screen bg-black"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-50 text-white hover:bg-opacity-80 transition"
      >
        <FaArrowLeft size={24} />
      </button>

      {/* Spinner overlay */}
      {videoLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <Spinner />
        </div>
      )}

      {/* Video */}
      <div className="absolute inset-0 bg-black">
        <video
          ref={videoRef}
          controls
          crossOrigin="anonymous"
          preload="metadata"
          playsInline
          className="w-full"
          autoPlay
          poster={poster}
        >
          <track kind="subtitles" src="" srcLang="en" label="English" default />
        </video>
      </div>
    </motion.div>
  );
}
