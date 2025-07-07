import React, { useEffect, useMemo, useRef, useState } from "react";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";
import Hls from "hls.js";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { IoMdArrowBack } from "react-icons/io";
import { putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { useSelector } from "react-redux";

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

export default function VideoPlayer() {
  const ref = useRef(null);
  const playerRef = useRef(null);
  const currentTimeRef = useRef(0);
  const { videoId } = useParams();
  const location = useLocation();
  const movie = location.state?.movie;
  const navigate = useNavigate();
  const url = decodeURIComponent(videoId);
  const profileData = useSelector((state) =>
    parseInt(
      state?.profile?.profileData?.subscription?.subscriptionId?.quality,
      10
    )
  );

  const getAvailableQualities = (maxQuality) => {
    const all = [1080, 720, 480, 360];
    return all.filter((q) => q <= maxQuality);
  };

  const plyrOptions = useMemo(() => {
    const allowed = getAvailableQualities(profileData || 480);

    return {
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
        "quality",
      ],
      settings: ["captions", "quality", "speed", "loop"],
      speed: { selected: 1, options: [0.5, 1, 1.25, 1.5, 2] },
      quality: {
        default: allowed[0],
        options: allowed,
        forced: true,
        onChange: (quality) => {
          console.log("Selected quality:", quality);
        },
      },
      autoplay: false,
    };
  }, [profileData]);

  useEffect(() => {
    const video = ref?.current?.plyr?.media;
    console.log({ video });
    if (!video || !url) return;

    if (Hls.isSupported() && url.endsWith(".m3u8")) {
      const hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const allQualities = hls.levels.map((l) => l.height);
        let filteredQualities = [];

        if (profileData === 720) {
          filteredQualities = allQualities.filter((q) => q <= 720);
        } else if (profileData === 1080) {
          filteredQualities = allQualities;
        } else {
          filteredQualities = allQualities.filter((q) => q <= 480);
        }

        const availableQualities = [...new Set(filteredQualities)].sort(
          (a, b) => b - a
        );

        const player = ref.current?.plyr;

        if (player) {
          player.quality = {
            default: availableQualities[0],
            options: availableQualities,
            forced: true,
            onChange: (newQuality) => {
              const level = hls.levels.findIndex(
                (l) => l.height === newQuality
              );
              hls.currentLevel = level;
            },
          };

          player.config.quality = {
            default: availableQualities[0],
            options: availableQualities,
            forced: true,
            onChange: (newQuality) => {
              const level = hls.levels.findIndex(
                (l) => l.height === newQuality
              );
              hls.currentLevel = level;
            },
          };

          player.elements.settings.buttons.quality?.click?.();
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
  }, [url, profileData]);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const player = ref.current?.plyr;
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
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  console.log({ playerRef: playerRef?.current });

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
          ref={playerRef}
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
