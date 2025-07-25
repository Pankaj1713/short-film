import { useEffect, useRef, useState } from "react";
import Plyr from "plyr";
import Hls from "hls.js";
import "plyr/dist/plyr.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getAPI, putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const hlsRef = useRef(null);
  const currentTimeRef = useRef(null);
  const { videoId } = useParams();
  const [profileData, setProfileData] = useState(null);
  const location = useLocation();
  const movie = location.state?.movie;
  console.log({ movie });
  const poster = movie?.banner?.url;
  const navigate = useNavigate();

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
  }, []);

  useEffect(() => {
    if (!profileData) return;

    const video = videoRef.current;
    if (!video) return;

    const source = decodeURIComponent(videoId);
    const defaultOptions = {
      controls: [
        "play-large", // The big play button in the center
        "rewind", // 10s back
        "play", // Play/pause button
        "fast-forward", // 10s forward
        "progress", // Seek bar
        "current-time",
        "duration", // Duration of media
        "mute",
        "volume",
        "captions", // Subtitles toggle
        "settings", // Settings (quality, speed, etc)
        "fullscreen", // Fullscreen toggle
      ],
    };

    const updateQuality = (newQuality) => {
      if (hlsRef.current) {
        if (newQuality === 0) {
          hlsRef.current.currentLevel = -1; // Auto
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

    if (Hls.isSupported()) {
      hlsRef.current = new Hls();
      hlsRef.current.loadSource(source);

      hlsRef.current.attachMedia(video);

      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        const profileQualities = (profileData || []).map((res) =>
          parseInt(res.replace("p", ""))
        );

        defaultOptions.quality = {
          default: profileQualities.includes(720) ? 720 : 0,
          options: profileQualities,
          forced: true,
          onChange: updateQuality,
        };

        defaultOptions.i18n = {
          qualityLabel: {
            0: "Auto",
          },
        };

        playerRef.current = new Plyr(video, defaultOptions);

        // Seek to saved time if available
        const startTimeInSeconds = (movie?.minutesCovered || 0) * 60;

        // Wait until metadata is loaded
        video.addEventListener("loadedmetadata", () => {
          if (startTimeInSeconds > 0 && startTimeInSeconds < video.duration) {
            video.currentTime = startTimeInSeconds;
          }
          playerRef.current.play().catch((err) => {
            console.warn("Autoplay failed:", err);
          });
        });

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
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [videoId, profileData]);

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

      {/* --- Video element goes here --- */}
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
