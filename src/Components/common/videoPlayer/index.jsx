import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getAPI, putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { FaArrowLeft } from "react-icons/fa6";
import Spinner from "../spinner";
import SubscriptionLimitModal from "../modal/subscriptionLimitModal";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const hlsRef = useRef(null);
  const { videoId } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [videoLoading, setVideoLoading] = useState(true);
  const [plyrLoaded, setPlyrLoaded] = useState(false);
  const [showAds, setShowAds] = useState(null);
  const [profile, setProfile] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const location = useLocation();
  const movie = location.state?.movie;
  const poster = movie?.banner?.url;
  const navigate = useNavigate();
  const MAX_FREE_TIME = 30;

  useEffect(() => {
    const getProfileData = async () => {
      try {
        const response = await getAPI(APIS.PROFILE);
        setProfile(response?.data);
        setShowAds(response?.data?.subscription?.subscriptionId?.addsIncluded);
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
    const playerWrapper = document.querySelector(".plyr");
    if (!playerWrapper) return;

    if (videoLoading) {
      playerWrapper.classList.add("hide-plyr-loading");
    } else {
      playerWrapper.classList.remove("hide-plyr-loading");
    }

    return () => {
      playerWrapper?.classList.remove("hide-plyr-loading");
    };
  }, [videoLoading]);

  const languageNameToCode = {
    English: "en",
    Hindi: "hi",
    Spanish: "es",
    Portuguese: "pt",
    Arabic: "ar",
    Chinese: "zh",
    French: "fr",
    German: "de",
    Italian: "it",
    Japanese: "ja",
    Korean: "ko",
    Russian: "ru",
    Turkish: "tr",
    Polish: "pl",
    Dutch: "nl",
    Swedish: "sv",
    Norwegian: "no",
    Danish: "da",
    Finnish: "fi",
    Greek: "el",
  };

  const availableSubtitles = movie?.subtitlesFiles || [];

  const firstSubtitleLang = languageNameToCode[availableSubtitles[0]?.language];

  console.log({
    availableSubtitles,
    firstSubtitleLang,
  });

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
      "settings",
      "captions",
      "fullscreen",
    ],
    captions: {
      active: true,
      language: firstSubtitleLang,
    },
    seekTime: 10,
    ...(showAds && {
      ads: {
        enabled: true,
        tagUrl:
          "https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8998&host=theshortfilmshow.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=$%7BGPP_STRING_534%7D&gpp_sid=$%7BGPP_SID%7D&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]",
      },
    }),
  };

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
        width: 40px;
        height: 40px;
        background: url('/play.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="play"][aria-pressed="true"]::after {
        background-image: url('/pause.svg');
      }

      .plyr__control[data-plyr="rewind"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/rewind.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="fast-forward"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/forward.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="mute"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/volume.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="mute"][aria-pressed="true"]::after {
        background-image: url('/mute.svg');
      }

      .plyr__control[data-plyr="captions"]::after {
        content: '';
        width: 40px;
        height: 40px;
        background: url('/captions.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="captions"][aria-pressed="true"]::after {
        background-image: url('/captions-on.svg');
      }

      .plyr__control[data-plyr="settings"]:not(.plyr__menu__container *)::after {

        content: '';
        width: 40px;
        height: 40px;
        background: url('/settings.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }

      .plyr__control[data-plyr="fullscreen"]::after {
        content: '';
        width: 40px;
        height: 40px;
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
        width: 40px;
        height: 40px;
        background: url('/replay.svg') no-repeat center;
        background-size: contain;
        display: inline-block;
      }
      .plyr__captions {
        display: block !important;
        position: absolute !important;
        bottom: 80px !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        z-index: 3 !important;
        pointer-events: none !important;
        max-width: 90% !important;
        text-align: center !important;
      }

      .plyr__caption {
        background: rgba(0, 0, 0, 0.8) !important;
        color: white !important;
        font-size: 18px !important;
        font-weight: 400 !important;
        line-height: 1.4 !important;
        padding: 10px 16px !important;
        border-radius: 6px !important;
        display: inline-block !important;
        margin: 0 auto !important;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8) !important;
        white-space: pre-wrap !important;
        word-wrap: break-word !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3) !important;
      }

      /* Ensure captions are visible when active */
      .plyr--captions-active .plyr__captions {
        display: block !important;
        opacity: 1 !important;
        visibility: visible !important;
      }

      /* Hide captions when not active */
      .plyr:not(.plyr--captions-active) .plyr__captions {
        display: none !important;
      }

      /* Style the video container */
      .plyr {
        width: 100%;
        max-width: 100%;
        max-height: 100% !important;
      }

      .plyr__video-wrapper {
        background: #000;
      }
      .plyr__captions:empty,
      .plyr__caption:empty {
        display: none !important;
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

  useEffect(() => {
    if (!profile || !videoRef.current) return;

    const video = videoRef.current;

    const handleTimeUpdate = (e) => {
      if (profile.watchTime >= MAX_FREE_TIME && profile?.subscription?.trial) {
        e.preventDefault();
        video.pause();
        setShowModal(true);
      }
    };

    const blockPlay = (e) => {
      if (profile.watchTime >= MAX_FREE_TIME && profile?.subscription?.trial) {
        e.preventDefault();
        video.pause();
        setShowModal(true);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", blockPlay);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", blockPlay);
    };
  }, [profile, movie]);

  // Track progress every 5 seconds
  useEffect(() => {
    if (!profile || !videoRef.current) return;

    const video = videoRef.current;

    const handleTimeUpdate = () => {
      const currentMinutes = video.currentTime / 60;
      const totalWatched = (movie?.minutesCovered || 0) + currentMinutes;

      if (
        profile.watchTime + totalWatched >= MAX_FREE_TIME &&
        profile?.subscription?.trial
      ) {
        video.pause();
      }
    };

    const blockPlay = (e) => {
      const currentMinutes = video.currentTime / 60;
      const totalWatched = (movie?.minutesCovered || 0) + currentMinutes;

      if (profile.watchTime >= MAX_FREE_TIME && profile?.subscription?.trial) {
        e.preventDefault();
        video.pause();
        setShowModal(true);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", blockPlay);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", blockPlay);
    };
  }, [profile, movie]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !movie?._id) return;

    const handleBeforeUnload = async () => {
      try {
        const currentTime = Math.floor(video.currentTime);
        const totalDuration = Math.floor(video.duration);

        await putAPI(APIS.UPDATE_MOVIE_TIME, {
          uploadId: movie._id,
          timeStampInMin: Math.ceil(currentTime / 60),
          isComplete: currentTime >= totalDuration - 1,
        });
      } catch (error) {
        console.error("Error updating movie watch time:", error);
      }
    };

    const handleVideoEnd = async () => {
      try {
        await putAPI(APIS.UPDATE_MOVIE_TIME, {
          uploadId: movie._id,
          timeStampInMin: Math.ceil(video.duration / 60),
          isComplete: true,
        });
        console.log("✅ Video completed — API updated successfully");
      } catch (error) {
        console.error("Error updating movie completion:", error);
      }
    };

    // Add listeners
    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handleBeforeUnload);
    video.addEventListener("ended", handleVideoEnd);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handleBeforeUnload);
      video.removeEventListener("ended", handleVideoEnd);
    };
  }, [movie]);

  useEffect(() => {
    if (videoLoading) {
      document.body.classList.add("hide-plyr-loading");
    } else {
      document.body.classList.remove("hide-plyr-loading");
    }
    return () => {
      document.body.classList.remove("hide-plyr-loading");
    };
  }, [videoLoading]);

  useEffect(() => {
    if (!profileData || !plyrLoaded) return;

    const video = videoRef.current;
    if (!video) return;

    const source = decodeURIComponent(videoId);
    const Hls = window.Hls;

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

        playerRef.current = new window.Plyr(video, options);

        playerRef.current.on("ready", () => {
          setTimeout(() => {
            const tracks = video.textTracks;
            console.log("[v0] Text tracks loaded:", tracks.length);

            if (tracks && tracks.length > 0) {
              for (let i = 0; i < tracks.length; i++) {
                const track = tracks[i];
                console.log({ track });
                console.log(
                  "[v0] Track",
                  i,
                  "- Kind:",
                  track.kind,
                  "Label:",
                  track.label,
                  "Lang:",
                  track.language
                );

                if (track.kind === "captions" || track.kind === "subtitles") {
                  track.mode = i === 0 ? "showing" : "hidden";
                }
              }
            }
          }, 500); // Increased delay to ensure tracks are fully loaded
        });

        video.addEventListener("loadeddata", async () => {
          setVideoLoading(false);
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
      playerRef.current = new window.Plyr(video, defaultOptions);
      playerRef.current.play().catch((err) => {
        console.warn("Autoplay failed:", err);
      });
      video.addEventListener("loadeddata", async () => {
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

  const handleGoBack = () => {
    try {
      navigate(-1);

      setTimeout(async () => {
        const video = videoRef.current;
        if (!video || !movie?._id) return;

        const currentTime = Math.floor(video.currentTime);
        const totalDuration = Math.floor(video.duration);

        await putAPI(APIS.UPDATE_MOVIE_TIME, {
          uploadId: movie._id,
          timeStampInMin: Math.ceil(currentTime / 60),
          isComplete: currentTime >= totalDuration - 1,
        });
      }, 0);
    } catch (error) {
      console.error("Error updating movie watch time after navigation:", error);
    }
  };

  return (
    <div
      className="relative h-screen w-full bg-black"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Back button */}
      <button
        onClick={handleGoBack}
        className="absolute top-4 left-4 z-50 text-[#f6ae1b] hover:bg-opacity-80 transition"
      >
        <FaArrowLeft size={40} />
      </button>

      {/* Loading spinner overlay */}
      {videoLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <Spinner />
        </div>
      )}

      {/* Video container */}
      <div className="absolute inset-0 bg-black flex items-center justify-center">
        <video
          ref={videoRef}
          controls
          crossOrigin="anonymous"
          preload="metadata"
          playsInline
          className="w-full max-h-full object-contain"
          autoPlay
          poster={poster}
        >
          {availableSubtitles &&
            availableSubtitles.map((subtitle, idx) => {
              const langCode =
                languageNameToCode[subtitle?.language] ||
                subtitle.language?.slice(0, 2).toLowerCase() ||
                "en";
              console.log("[v0] Subtitle track:", {
                language: subtitle?.language,
                langCode,
                url: subtitle.url,
              });
              return (
                <track
                  key={subtitle?._id || subtitle.language + idx}
                  kind="subtitles"
                  label={subtitle.language}
                  srclang={langCode}
                  src={subtitle.url}
                  default={idx === 0}
                />
              );
            })}
        </video>
        <SubscriptionLimitModal
          open={showModal}
          onClose={() => setShowModal(false)}
        />
      </div>
    </div>
  );
}
