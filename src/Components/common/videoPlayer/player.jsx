import { useEffect, useRef } from "react";
import Plyr from "plyr";
import Hls from "hls.js";
import "plyr/dist/plyr.css";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const hlsRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const source =
      "https://vz-6c601f31-413.b-cdn.net/161c082b-dd99-4473-83af-41034d453cb2/playlist.m3u8";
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
