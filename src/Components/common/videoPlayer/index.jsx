// import React, {
//   useRef,
//   useState,
//   useEffect,
//   useImperativeHandle,
//   forwardRef,
// } from "react";
// import {
//   FaPlay,
//   FaPause,
//   FaVolumeUp,
//   FaVolumeMute,
//   FaVolumeDown,
//   FaExpand,
//   FaCompress,
//   FaCog,
//   FaLock,
//   FaUnlock,
// } from "react-icons/fa";
// import { MdReplay10, MdForward10 } from "react-icons/md";
// import Spinner from "../spinner";

// const VideoPlayer = forwardRef(
//   ({ videoSources = [], poster, className = "" }, ref) => {
//     const videoRef = useRef(null);
//     const resRef = useRef(null);
//     const containerRef = useRef(null);

//     const [isPlaying, setIsPlaying] = useState(false);
//     const [currentTime, setCurrentTime] = useState(0);
//     const [duration, setDuration] = useState(0);
//     const [showResOptions, setShowResOptions] = useState(false);
//     const [selectedResolution, setSelectedResolution] = useState("720p");
//     const [volume, setVolume] = useState(1);
//     const [isMuted, setIsMuted] = useState(false);
//     const [isFullscreen, setIsFullscreen] = useState(false);
//     const [isLoading, setIsLoading] = useState(true);
//     const [isBuffering, setIsBuffering] = useState(false);
//     const [isLocked, setIsLocked] = useState(false);
//     const [showControls, setShowControls] = useState(true);
//     const [wasPlaying, setWasPlaying] = useState(false);

//     const resolutions = videoSources.map((video) => video.label);

//     useEffect(() => {
//       if (!isLocked) {
//         const timer = setTimeout(() => setShowControls(false), 3000);
//         return () => clearTimeout(timer);
//       }
//     }, [currentTime, isLocked]);

//     useEffect(() => {
//       if (isLocked) return;

//       const resetTimer = () => {
//         setShowControls(true);
//         clearTimeout(window.hideControlsTimer);
//         window.hideControlsTimer = setTimeout(
//           () => setShowControls(false),
//           3000
//         );
//       };

//       document.addEventListener("mousemove", resetTimer);
//       document.addEventListener("touchstart", resetTimer);
//       resetTimer();

//       return () => {
//         document.removeEventListener("mousemove", resetTimer);
//         document.removeEventListener("touchstart", resetTimer);
//         clearTimeout(window.hideControlsTimer);
//       };
//     }, [isLocked]);

//     const getVideoSource = () => {
//       const match = videoSources.find(
//         (video) => video.label === selectedResolution
//       );
//       return match?.src || videoSources[0]?.src || "";
//     };

//     const togglePlay = () => {
//       if (videoRef.current.paused) {
//         videoRef.current.play();
//         setIsPlaying(true);
//       } else {
//         videoRef.current.pause();
//         setIsPlaying(false);
//       }
//     };

//     const forward10Seconds = () => {
//       if (videoRef.current) {
//         videoRef.current.currentTime += 10;
//         setCurrentTime(videoRef.current.currentTime);
//       }
//     };

//     const rewind10Seconds = () => {
//       if (videoRef.current) {
//         videoRef.current.currentTime -= 10;
//         setCurrentTime(videoRef.current.currentTime);
//       }
//     };

//     const handleTimeUpdate = () => {
//       setCurrentTime(videoRef.current.currentTime);
//     };

//     // const handleResolutionSelect = (res) => {
//     //   setSelectedResolution(res);
//     //   setShowResOptions(false);
//     // };
//     const handleResolutionSelect = (res) => {
//       if (!videoRef.current) return;

//       const currentPlaybackTime = videoRef.current.currentTime;
//       const isVideoPlaying = !videoRef.current.paused;

//       setSelectedResolution(res);
//       setShowResOptions(false);
//       setWasPlaying(isVideoPlaying);

//       const handleLoadedMetadata = () => {
//         videoRef.current.currentTime = currentPlaybackTime;

//         if (wasPlaying) {
//           videoRef.current.play();
//         }

//         videoRef.current.removeEventListener(
//           "loadedmetadata",
//           handleLoadedMetadata
//         );
//       };

//       videoRef.current.addEventListener("loadedmetadata", handleLoadedMetadata);

//       videoRef.current.load();
//     };

//     const handleVolumeChange = (e) => {
//       const newVolume = parseFloat(e.target.value);
//       setVolume(newVolume);
//       if (videoRef.current) {
//         videoRef.current.volume = newVolume;
//         videoRef.current.muted = newVolume === 0;
//         setIsMuted(newVolume === 0);
//       }
//     };

//     const toggleMute = () => {
//       if (videoRef.current) {
//         videoRef.current.muted = !isMuted;
//         setIsMuted(!isMuted);
//       }
//     };

//     const toggleFullscreen = () => {
//       if (!document.fullscreenElement) {
//         containerRef.current.requestFullscreen().then(() => {
//           setIsFullscreen(true);
//           if (screen.orientation && screen.orientation.lock) {
//             screen.orientation.lock("landscape").catch(() => {});
//           }
//         });
//       } else {
//         document.exitFullscreen().then(() => {
//           setIsFullscreen(false);
//           if (screen.orientation && screen.orientation.unlock) {
//             screen.orientation.unlock();
//           }
//         });
//       }
//     };

//     const toggleLock = () => {
//       setIsLocked((prev) => !prev);
//     };

//     useEffect(() => {
//       const video = videoRef.current;
//       if (video) {
//         const handleLoaded = () => {
//           onReady?.(); // optional parent callback
//         };
//         video.addEventListener("loadeddata", handleLoaded);
//         return () => video.removeEventListener("loadeddata", handleLoaded);
//       }
//     }, []);

//     useEffect(() => {
//       const video = videoRef.current;
//       if (!video) return;

//       const handleMetadata = () => {
//         setDuration(video.duration);
//         setIsLoading(false);
//       };

//       const handleWaiting = () => setIsBuffering(true);
//       const handlePlaying = () => setIsBuffering(false);

//       video.addEventListener("loadedmetadata", handleMetadata);
//       video.addEventListener("waiting", handleWaiting);
//       video.addEventListener("playing", handlePlaying);
//       video.load();

//       return () => {
//         video.removeEventListener("loadedmetadata", handleMetadata);
//         video.removeEventListener("waiting", handleWaiting);
//         video.removeEventListener("playing", handlePlaying);
//       };
//     }, []);

//     useImperativeHandle(ref, () => ({
//       playVideo: () => {
//         if (videoRef.current) {
//           videoRef.current.play();
//           setIsPlaying(true);
//         }
//       },
//       requestFullscreen: () => {
//         if (containerRef.current && !document.fullscreenElement) {
//           containerRef.current.requestFullscreen();
//           setIsFullscreen(true);
//         }
//       },
//     }));

//     const formatTime = (time) => {
//       const minutes = Math.floor(time / 60)
//         .toString()
//         .padStart(2, "0");
//       const seconds = Math.floor(time % 60)
//         .toString()
//         .padStart(2, "0");
//       return `${minutes}:${seconds}`;
//     };

//     return (
//       // <div
//       //   ref={containerRef}
//       //   className="relative w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg"
//       // >
//       <div
//         ref={containerRef}
//         className="relative w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg"
//       >
//         <video
//           ref={videoRef}
//           src={getVideoSource()}
//           poster={poster}
//           onTimeUpdate={handleTimeUpdate}
//           controls={false}
//           className="w-full h-auto"
//         />
//         {(isLoading || isBuffering) && (
//           <div className="absolute inset-0 flex justify-center items-center bg-black/50">
//             <Spinner stroke="#fff" />
//           </div>
//         )}
//         {!isLoading && !isBuffering && !isLocked && showControls && (
//           <div className="absolute inset-0 flex flex-col justify-center items-center gap-4 pointer-events-none">
//             <div className="flex gap-6 items-center p-4 rounded-full pointer-events-auto">
//               <button onClick={rewind10Seconds} className="text-white text-3xl">
//                 <MdReplay10 />
//               </button>
//               <button onClick={togglePlay} className="text-white text-4xl">
//                 {isPlaying ? <FaPause /> : <FaPlay />}
//               </button>
//               <button
//                 onClick={forward10Seconds}
//                 className="text-white text-3xl"
//               >
//                 <MdForward10 />
//               </button>
//             </div>
//           </div>
//         )}
//         {showControls && (
//           <button
//             onClick={toggleLock}
//             className="absolute top-2 right-2 text-white text-2xl z-50"
//           >
//             {isLocked ? <FaLock /> : <FaUnlock />}
//           </button>
//         )}

//         {showControls && !isLocked && (
//           <input
//             type="range"
//             min="0"
//             max={duration}
//             step="0.1"
//             value={currentTime}
//             aria-label="video progress"
//             onChange={(e) => {
//               const newTime = parseFloat(e.target.value);
//               videoRef.current.currentTime = newTime;
//               setCurrentTime(newTime);
//             }}
//             className="video-slider absolute bottom-16 left-0 right-0 w-full"
//             style={{
//               background: `linear-gradient(to right, #ef4444 ${
//                 (currentTime / duration) * 100
//               }%, #4b5563 ${(currentTime / duration) * 100}%)`,
//             }}
//           />
//         )}

//         {!isLocked && showControls && (
//           <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-white text-sm px-4 py-2 rounded-md">
//             <span>
//               {formatTime(currentTime)} / {formatTime(duration)}
//             </span>

//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-2">
//                 <button onClick={toggleMute} className="text-white">
//                   {isMuted ? (
//                     <FaVolumeMute />
//                   ) : volume <= 0.5 ? (
//                     <FaVolumeDown />
//                   ) : (
//                     <FaVolumeUp />
//                   )}
//                 </button>
//                 <input
//                   type="range"
//                   min="0"
//                   max="1"
//                   step="0.01"
//                   value={volume}
//                   onChange={handleVolumeChange}
//                   className={`w-20 ${
//                     isMuted ? "opacity-50 cursor-not-allowed" : ""
//                   }`}
//                   disabled={isMuted}
//                 />
//               </div>

//               <div className="relative">
//                 <button
//                   className="text-white flex items-center gap-1"
//                   onClick={() => setShowResOptions((prev) => !prev)}
//                 >
//                   <FaCog className="text-lg" />
//                   {selectedResolution}
//                 </button>

//                 {showResOptions && (
//                   <div
//                     ref={resRef}
//                     className="absolute bottom-full mb-2 right-0 w-32 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl overflow-hidden z-50"
//                   >
//                     {resolutions.map((res) => (
//                       <div
//                         key={res}
//                         onClick={() => handleResolutionSelect(res)}
//                         className={`px-4 py-2 text-sm text-white cursor-pointer hover:bg-zinc-700 transition-colors ${
//                           res === selectedResolution
//                             ? "bg-zinc-800 font-semibold"
//                             : ""
//                         }`}
//                       >
//                         {res}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               <button onClick={toggleFullscreen} className="text-white text-lg">
//                 {isFullscreen ? <FaCompress /> : <FaExpand />}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   }
// );

// export default VideoPlayer;
import React, { useEffect, useRef } from "react";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";
import Hls from "hls.js";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { IoMdArrowBack } from "react-icons/io";

const defaultPoster = "https://cdn.plyr.io/static/blank.jpg";
const defaultCaptions = [
  {
    kind: "captions",
    label: "English",
    srclang: "en",
    src: "https://cdn.plyr.io/static/demo.captions.vtt",
    default: true,
  },
];

const plyrOptions = {
  controls: [
    "play-large",
    "play",
    "rewind",
    "fast-forward",
    "progress",
    "current-time",
    "duration",
    "mute",
    "volume",
    "captions",
    "settings",
    "pip",
    "airplay",
    "fullscreen",
  ],
  settings: ["captions", "quality", "speed", "loop"],
  speed: { selected: 1, options: [0.5, 1, 1.25, 1.5, 2] },
  quality: {
    default: 720,
    options: [1080, 720, 480, 360],
    forced: false,
  },
  autoplay: false,
};

export default function VideoPlayer() {
  const ref = useRef(null);
  // const { videoId } = useParams();
  const navigate = useNavigate();
  // const url = decodeURIComponent(videoId);
  const videoId = "/videos/videoplayback.mp4";
  const url = decodeURIComponent(videoId);

  useEffect(() => {
    const video = ref?.current?.plyr?.media;
    if (!video || !url) return;

    if (Hls.isSupported() && url.endsWith(".m3u8")) {
      const hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, function () {
        if (hls.levels.length > 1) {
          window.plyr = ref.current.plyr;
          ref.current.plyr.options.quality = {
            default: hls.levels[0].height,
            options: hls.levels.map((l) => l.height),
            forced: true,
            onChange: (quality) => {
              const level = hls.levels.findIndex((l) => l.height === quality);
              hls.currentLevel = level;
            },
          };
        }
      });

      return () => {
        hls.destroy();
      };
    } else if (
      video.canPlayType("application/vnd.apple.mpegurl") &&
      url.endsWith(".m3u8")
    ) {
      video.src = url;
    }
  }, [url]);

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
        className="absolute top-4 left-4 z-50  text-white hover:bg-opacity-80 transition"
      >
        <IoMdArrowBack size={24} />
      </button>

      <div className="absolute inset-0 bg-black">
        <Plyr
          ref={ref}
          source={{
            type: "video",
            sources: [
              {
                src: url,
                type: url.endsWith(".m3u8")
                  ? "application/x-mpegURL"
                  : "video/mp4",
              },
            ],
            tracks: defaultCaptions,
            poster: defaultPoster,
          }}
          options={plyrOptions}
          autoPlay={true}
        />
      </div>
    </motion.div>
  );
}
