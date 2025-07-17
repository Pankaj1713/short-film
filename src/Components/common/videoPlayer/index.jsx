// import React, { useEffect, useMemo, useRef, useState } from "react";
// import Plyr from "plyr-react";
// import "plyr-react/plyr.css";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { motion } from "framer-motion";
// import { IoMdArrowBack } from "react-icons/io";
// import { getAPI, putAPI } from "../../../api/services";
// import { APIS } from "../../../api/endPoints";

// const defaultPoster = "https://cdn.plyr.io/static/blank.jpg";
// const defaultCaptions = [
//   {
//     kind: "captions",
//     label: "English",
//     srclang: "en",
//     src: "https://cdn.plyr.io/static/demo.captions.vtt",
//     default: true,
//   },
// ];

// export default function VideoPlayer() {
//   const ref = useRef(null);
//   const currentTimeRef = useRef(0);
//   const { videoId } = useParams();
//   const location = useLocation();
//   const movie = location.state?.movie;
//   const navigate = useNavigate();
//   const url = decodeURIComponent(videoId);
//   const hlsRef = useRef(null);
//   const [selectedResolution, setSelectedResolution] = useState("");

//   const [isLoading, setIsLoading] = useState(false);
//   const [profileData, setProfileData] = useState(null);
//   const [movieData, setMovieData] = useState(null);

//   // Fetch profile data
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

//   // Fetch movie data
//   useEffect(() => {
//     const getMovie = async () => {
//       setIsLoading(true);
//       try {
//         const movieId = movie?._id;
//         if (!movieId) return;
//         const response = await getAPI(
//           `${APIS.GET_MOVIE_BASED_ON_ID}/${movieId}`
//         );
//         setMovieData(response?.data);
//       } catch (error) {
//         console.error("Error fetching movie data:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     getMovie();
//   }, []);

//   // Utility functions
//   const parseQualities = (qualities = []) =>
//     qualities
//       ?.map((q) => parseInt(q.replace("p", "")))
//       .filter((q) => !isNaN(q))
//       .sort((a, b) => b - a);

//   const allowedQualities = parseQualities(profileData);

//   // Controls options
//   const plyrOptions = useMemo(() => {
//     return {
//       controls: [
//         "play-large",
//         "play",
//         "rewind",
//         "fast-forward",
//         "progress",
//         "current-time",
//         "duration",
//         "mute",
//         "volume",
//         "captions",
//         "settings",
//         "pip",
//         "airplay",
//         "fullscreen",
//         "quality",
//       ],
//       settings: ["captions", "quality", "speed", "loop"],
//       speed: { selected: 1, options: [0.5, 1, 1.25, 1.5, 2] },
//       quality: {
//         default: allowedQualities?.[0],
//         options: allowedQualities,
//         forced: true,
//         onChange: (quality) => {
//           const match = movieData?.links?.find(
//             (l) => l.resolution === `${quality}p`
//           );
//           if (match) {
//             setSelectedResolution(match.url);
//           }
//         },
//       },
//       autoplay: true,
//     };
//   }, [profileData, movieData]);

//   // Periodically update current time
//   useEffect(() => {
//     const interval = setInterval(async () => {
//       try {
//         const player = ref.current;
//         console.log({ player });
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
//     }, 10000);
//     return () => clearInterval(interval);
//   }, []);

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
//         <IoMdArrowBack size={24} />
//       </button>

//       {/* Optional loading overlay */}
//       {/* {isLoading && (
//         <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 z-40">
//           <div className="flex flex-col items-center space-y-4">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
//           </div>
//         </div>
//       )} */}

//       <div className="absolute inset-0 bg-black">
//         <Plyr
//           onReady={(player) => {
//             ref.current = player; // store the Plyr instance
//           }}
//           source={{
//             type: "video",
//             sources: [
//               {
//                 src: url,
//                 type: url.endsWith(".m3u8")
//                   ? "application/x-mpegURL"
//                   : "video/mp4",
//               },
//             ],
//             tracks: defaultCaptions,
//             poster: defaultPoster,
//           }}
//           options={plyrOptions}
//           autoPlay={true}
//         />
//       </div>
//     </motion.div>
//   );
// }

import { useEffect, useRef } from "react";
import Plyr from "plyr";
import Hls from "hls.js";
import "plyr/dist/plyr.css";
import { useParams } from "react-router-dom";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const hlsRef = useRef(null);
  const { videoId } = useParams();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const source = decodeURIComponent(videoId);
    const defaultOptions = {};

    const updateQuality = (newQuality) => {
      if (hlsRef.current) {
        if (newQuality === 0) {
          hlsRef.current.currentLevel = -1; // AUTO
        } else {
          hlsRef.current.levels.forEach((level, levelIndex) => {
            if (level.height === newQuality) {
              hlsRef.current.currentLevel = levelIndex;
            }
          });
        }
      }
    };

    if (Hls.isSupported()) {
      hlsRef.current = new Hls();
      hlsRef.current.loadSource(source);

      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        const availableQualities = hlsRef.current.levels.map((l) => l.height);
        availableQualities.unshift(0); // Add "Auto" option

        defaultOptions.quality = {
          default: 0,
          options: availableQualities,
          forced: true,
          onChange: updateQuality,
        };

        defaultOptions.i18n = {
          qualityLabel: {
            0: "Auto",
          },
        };

        hlsRef.current.attachMedia(video);
        playerRef.current = new Plyr(video, defaultOptions);

        hlsRef.current.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
          const span = document.querySelector(
            ".plyr__menu__container [data-plyr='quality'][value='0'] span"
          );
          if (span && hlsRef.current.autoLevelEnabled) {
            span.innerHTML = `AUTO (${
              hlsRef.current.levels[data.level].height
            }p)`;
          } else if (span) {
            span.innerHTML = `AUTO`;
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

      hlsRef.current.attachMedia(video);
    } else {
      video.src = source;
      playerRef.current = new Plyr(video, defaultOptions);
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, []);

  return (
    <div className="container mx-auto my-24 w-full md:w-3/4 lg:w-2/3 xl:w-1/2">
      <video
        ref={videoRef}
        controls
        crossOrigin="anonymous"
        playsInline
        poster="https://bitdash-a.akamaihd.net/content/sintel/poster.png"
        className="w-full"
      />
    </div>
  );
}
