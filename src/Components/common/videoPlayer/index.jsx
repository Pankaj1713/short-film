import React, { useEffect, useMemo, useRef, useState } from "react";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { IoMdArrowBack } from "react-icons/io";
import { getAPI, putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";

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
  const currentTimeRef = useRef(0);
  const { videoId } = useParams();
  const location = useLocation();
  const movie = location.state?.movie;
  const navigate = useNavigate();
  const url = decodeURIComponent(videoId);

  const [isLoading, setIsLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [movieData, setMovieData] = useState(null);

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
    const getMovie = async () => {
      setIsLoading(true);
      try {
        const movieId = movie?._id;
        if (!movieId) return;

        const response = await getAPI(
          `${APIS.GET_MOVIE_BASED_ON_ID}/${movieId}`
        );
        setMovieData(response?.data);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getMovie();
  }, []);

  console.log({ movieData, profileData, url });

  const parseQualities = (qualities = []) => {
    return qualities
      ?.map((q) => parseInt(q.replace("p", "")))
      .filter((q) => !isNaN(q))
      .sort((a, b) => b - a);
  };

  const allowedQualities = parseQualities(profileData);

  const plyrOptions = useMemo(() => {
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
        default: allowedQualities?.[allowedQualities.length - 1],
        options: allowedQualities,
        forced: true,
        onChange: (quality) => {
          console.log("Selected quality:", quality);
        },
      },
      autoplay: false,
    };
  }, [profileData]);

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
