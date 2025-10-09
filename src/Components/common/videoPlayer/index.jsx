import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getAPI, putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import Spinner from "../spinner";
import { toast } from "react-toastify";
import {
    extractMetadataFromUrl,
    checkThumbnailExists,
    generateVideoThumbnail,
    createVideoMetadata,
} from "../../../Utils/hlsMetadata";
import { useDynamicMetaTags } from "../../../Utils/dynamicMetaTags";
import { useMovieContext } from "../../../Context/MovieContext";

export default function VideoPlayer() {
    const videoRef = useRef(null);
    const playerRef = useRef(null);
    const hlsRef = useRef(null);
    const currentTimeRef = useRef(0);
    const { videoId } = useParams();
    const [profileData, setProfileData] = useState(null);
    const [videoLoading, setVideoLoading] = useState(true);
    const [plyrLoaded, setPlyrLoaded] = useState(false);
    const [showAds, setShowAds] = useState(null);
    const [profile, setProfile] = useState(null);
    const [extractedMetadata, setExtractedMetadata] = useState(null);
    const [videoThumbnail, setVideoThumbnail] = useState(null);

    const location = useLocation();
    const movie = location.state?.movie;
    const poster = movie?.banner?.url;
    const navigate = useNavigate();
    const MAX_FREE_TIME = 90;
    const { updateMovie, clearMovie } = useMovieContext();

    const currentMetadata = useDynamicMetaTags({ movie });

    useEffect(() => {
        if (movie) {
            updateMovie(movie);
        } else {
            clearMovie();
        }

        return () => {
            clearMovie();
        };
    }, [movie, updateMovie, clearMovie]);

    useEffect(() => {
        const getProfileData = async () => {
            try {
                const response = await getAPI(APIS.PROFILE);
                setProfile(response?.data);
                setShowAds(
                    response?.data?.subscription?.subscriptionId?.addsIncluded
                );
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
        const extractMetadata = async () => {
            if (!movie && videoId) {
                try {
                    const metadata = await createVideoMetadata(videoId, movie);
                    setExtractedMetadata(metadata);

                    if (metadata.thumbnail) {
                        setVideoThumbnail(metadata.thumbnail);
                    }
                } catch (error) {
                    console.error("Error extracting metadata:", error);
                }
            }
        };

        extractMetadata();
    }, [movie, videoId]);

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
    };

    const availableSubtitles = movie?.subtitlesFiles || [];

    const firstSubtitleLang =
        availableSubtitles.length > 0 &&
        languageNameToCode[availableSubtitles[0].language];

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
        captions: {
            active: true,
            language: firstSubtitleLang,
        },
        seekTime: 10,
        ...(showAds && {
            ads: {
                enabled: true,
                tagUrl: "https://n1.smartyads.com/?c=v&m=api&res=xml&placementId=8657&host=theshortfilmshowcase.com&ip=[IP]&wPlayer=[WPLAYER]&hPlayer=[HPLAYER]&gdpr=[GDPR]&gdpr_consent=[GDPR_CONSENT_534]&gpp=${GPP_STRING_534}&gpp_sid=${GPP_SID}&coppa=[COPPA]&ua=[UA]&lmt=[LMT]&dnt=[DNT]&language=[LANGUAGE]&content_id=[CONTENT_ID]&content_title=[CONTENT_TITLE]&content_len=[CONTENT_LEN]&content_context=[CONTENT_CONTEXT]&keywords=[KEYWORDS]",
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
                        await loadScript(
                            "https://cdn.plyr.io/3.7.8/plyr.polyfilled.js"
                        );
                    }
                    if (!window.Hls) {
                        await loadScript(
                            "https://cdn.jsdelivr.net/npm/hls.js@latest"
                        );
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

    // Track progress every 5 seconds
    useEffect(() => {
        if (!profile || !videoRef.current) return;

        const video = videoRef.current;

        const handleTimeUpdate = () => {
            const currentMinutes = video.currentTime / 60;
            const totalWatched = (movie?.minutesCovered || 0) + currentMinutes;

            if (
                profile.watchTime + totalWatched >= MAX_FREE_TIME &&
                profile.trial
            ) {
                video.pause();
                toast.error(
                    "You have reached the 90-minute free viewing limit. Please subscribe to continue."
                );
            }
        };

        const blockPlay = (e) => {
            const currentMinutes = video.currentTime / 60;
            const totalWatched = (movie?.minutesCovered || 0) + currentMinutes;

            if (
                profile.watchTime + totalWatched >= MAX_FREE_TIME &&
                profile.trial
            ) {
                e.preventDefault();
                video.pause();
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
        const interval = setInterval(async () => {
            console.log("Watching");
            try {
                const player = playerRef.current;
                if (!player) return;

                const newTime = Math.floor(player.currentTime);
                const totalTime = Math.floor(player.duration);

                if (currentTimeRef.current !== newTime) {
                    currentTimeRef.current = newTime;
                    await putAPI(APIS.UPDATE_MOVIE_TIME, {
                        uploadId: movie._id,
                        timeStampInMin: Math.floor(newTime / 60)+1,
                        isComplete: totalTime === newTime,
                    });
                }
            } catch (error) {
                console.error("Error updating film time:", error);
            }
        }, 60000);

        console.log("Watch time");

        return () => clearInterval(interval);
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
                    const tracks = video.textTracks;
                    if (tracks && tracks.length > 0) {
                        for (let i = 0; i < tracks.length; i++) {
                            const track = tracks[i];
                            if (
                                track.kind === "subtitles" ||
                                track.kind === "captions"
                            ) {
                                track.mode = "showing";
                            }
                        }
                    }
                });

                const startTimeInSeconds = (movie?.minutesCovered || 0) * 60;
                video.addEventListener("loadedmetadata", () => {
                    if (
                        startTimeInSeconds > 0 &&
                        startTimeInSeconds < video.duration
                    ) {
                        video.currentTime = startTimeInSeconds;
                    }
                    playerRef.current.play().catch((err) => {
                        console.warn("Autoplay failed:", err);
                    });
                });

                video.addEventListener("loadeddata", async () => {
                    setVideoLoading(false);

                    // Generate thumbnail if no movie data and no extracted thumbnail
                    if (!movie && !videoThumbnail && video.videoWidth > 0) {
                        try {
                            const thumbnail = await generateVideoThumbnail(
                                video,
                                {
                                    width: 320,
                                    height: 180,
                                    quality: 0.8,
                                    timeOffset: 5, // Capture frame at 5 seconds
                                }
                            );
                            setVideoThumbnail(thumbnail);
                        } catch (error) {
                            console.error("Error generating thumbnail:", error);
                        }
                    }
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

                // Generate thumbnail if no movie data and no extracted thumbnail
                if (!movie && !videoThumbnail && video.videoWidth > 0) {
                    try {
                        const thumbnail = await generateVideoThumbnail(video, {
                            width: 320,
                            height: 180,
                            quality: 0.8,
                            timeOffset: 5, // Capture frame at 5 seconds
                        });
                        setVideoThumbnail(thumbnail);
                    } catch (error) {
                        console.error("Error generating thumbnail:", error);
                    }
                }
            });
        }

        return () => {
            playerRef.current?.destroy();
            playerRef.current = null;
            hlsRef.current?.destroy();
            hlsRef.current = null;
        };
    }, [videoId, profileData, plyrLoaded, movie]);

    // Dynamically inject comprehensive social meta tags for each video
    useEffect(() => {
        const currentUrl = window.location.href;
        const title =
            movie?.title || extractedMetadata?.title || "Exclusive Short Film";
        const description =
            movie?.description ||
            extractedMetadata?.description ||
            "Watch this exclusive short film on The Short Film Showcase.";
        const image =
            poster ||
            movie?.thumbnail?.url ||
            movie?.bannerImage?.url ||
            extractedMetadata?.thumbnail ||
            videoThumbnail ||
            "";
        const siteName =
            extractedMetadata?.siteName || "The Short Film Showcase";
        const videoId = extractedMetadata?.videoId || movie?._id || "unknown";

        const setMeta = ({ attr, key, value }) => {
            let el = document.head.querySelector(`${attr}="${key}"`);
            if (!el) {
                el = document.createElement("meta");
                el.setAttribute(attr, key);
                document.head.appendChild(el);
            }
            el.setAttribute("content", value);
            return el;
        };

        const created = [];
        try {
            // Update page title dynamically
            document.title = `${title} | ${siteName}`;

            // Open Graph meta tags
            created.push(
                setMeta({ attr: "property", key: "og:title", value: title })
            );
            created.push(
                setMeta({
                    attr: "property",
                    key: "og:description",
                    value: description,
                })
            );
            created.push(
                setMeta({
                    attr: "property",
                    key: "og:type",
                    value: "video.other",
                })
            );
            created.push(
                setMeta({ attr: "property", key: "og:url", value: currentUrl })
            );
            created.push(
                setMeta({
                    attr: "property",
                    key: "og:site_name",
                    value: siteName,
                })
            );
            created.push(
                setMeta({ attr: "property", key: "og:locale", value: "en_US" })
            );

            // Video-specific Open Graph tags
            created.push(
                setMeta({
                    attr: "property",
                    key: "video:duration",
                    value: movie?.duration || "",
                })
            );
            created.push(
                setMeta({
                    attr: "property",
                    key: "video:release_date",
                    value: movie?.createdAt || "",
                })
            );
            created.push(
                setMeta({
                    attr: "property",
                    key: "video:tag",
                    value: movie?.genre || "short film",
                })
            );

            // Image meta tags
            if (image) {
                created.push(
                    setMeta({ attr: "property", key: "og:image", value: image })
                );
                created.push(
                    setMeta({
                        attr: "property",
                        key: "og:image:width",
                        value: "1200",
                    })
                );
                created.push(
                    setMeta({
                        attr: "property",
                        key: "og:image:height",
                        value: "630",
                    })
                );
                created.push(
                    setMeta({
                        attr: "property",
                        key: "og:image:type",
                        value: "image/jpeg",
                    })
                );
                created.push(
                    setMeta({
                        attr: "property",
                        key: "og:image:alt",
                        value: `${title} - Thumbnail`,
                    })
                );

                // Twitter Card meta tags
                created.push(
                    setMeta({
                        attr: "name",
                        key: "twitter:image",
                        value: image,
                    })
                );
                created.push(
                    setMeta({
                        attr: "name",
                        key: "twitter:image:alt",
                        value: `${title} - Thumbnail`,
                    })
                );

                // Generic thumbnail tag used by some platforms
                created.push(
                    setMeta({ attr: "name", key: "thumbnail", value: image })
                );
                created.push(
                    setMeta({ attr: "name", key: "image", value: image })
                );
            }

            // Twitter Card meta tags
            created.push(
                setMeta({
                    attr: "name",
                    key: "twitter:card",
                    value: image ? "summary_large_image" : "summary",
                })
            );
            created.push(
                setMeta({ attr: "name", key: "twitter:title", value: title })
            );
            created.push(
                setMeta({
                    attr: "name",
                    key: "twitter:description",
                    value: description,
                })
            );
            created.push(
                setMeta({
                    attr: "name",
                    key: "twitter:site",
                    value: "@shortfilmshow",
                })
            );
            created.push(
                setMeta({
                    attr: "name",
                    key: "twitter:creator",
                    value: "@shortfilmshow",
                })
            );

            // Additional meta tags for better SEO and sharing
            created.push(
                setMeta({
                    attr: "name",
                    key: "description",
                    value: description,
                })
            );
            created.push(
                setMeta({
                    attr: "name",
                    key: "keywords",
                    value: `short film, ${
                        movie?.genre || "cinema"
                    }, ${videoId}, streaming, ${siteName}`,
                })
            );
            created.push(
                setMeta({ attr: "name", key: "author", value: siteName })
            );
            created.push(
                setMeta({ attr: "name", key: "robots", value: "index, follow" })
            );

            // Video-specific meta tags
            created.push(
                setMeta({ attr: "name", key: "video-id", value: videoId })
            );
            created.push(
                setMeta({ attr: "name", key: "content-type", value: "video" })
            );
            created.push(
                setMeta({
                    attr: "name",
                    key: "streaming-url",
                    value: currentUrl,
                })
            );

            // Schema.org structured data
            const schemaData = {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: title,
                description: description,
                thumbnailUrl: image,
                uploadDate: movie?.createdAt || new Date().toISOString(),
                contentUrl: currentUrl,
                embedUrl: currentUrl,
                publisher: {
                    "@type": "Organization",
                    name: siteName,
                    url: "https://theshortfilmshowcase.com",
                },
            };

            // Add schema.org structured data
            let schemaScript = document.head.querySelector(
                'script[type="application/ld+json"]'
            );
            if (!schemaScript) {
                schemaScript = document.createElement("script");
                schemaScript.type = "application/ld+json";
                document.head.appendChild(schemaScript);
                created.push(schemaScript);
            }
            schemaScript.textContent = JSON.stringify(schemaData);
        } catch (e) {
            console.error("Error setting meta tags:", e);
        }

        return () => {
            // Clean up only the tags we created in this run
            created.forEach((el) => {
                if (el && el.parentNode) {
                    el.parentNode.removeChild(el);
                }
            });
        };
    }, [poster, movie, extractedMetadata, videoThumbnail]);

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
                onClick={() => navigate(-1)}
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
                    poster={poster || videoThumbnail}
                >
                    {availableSubtitles &&
                        availableSubtitles.map((subtitle, idx) => (
                            <track
                                key={subtitle.language + idx}
                                kind="captions"
                                label={subtitle.language}
                                srcLang={
                                    languageNameToCode[subtitle.language] ||
                                    subtitle.language?.slice(0, 2).toLowerCase()
                                }
                                src={subtitle.url}
                                default={idx === 0}
                            />
                        ))}
                    {/* <track
            src="/subtitle.vtt"
            kind="subtitles"
            srclang="en"
            label="English"
          ></track> */}
                </video>
            </div>
        </div>
    );
}
