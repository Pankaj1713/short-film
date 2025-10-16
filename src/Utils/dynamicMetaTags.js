import React from "react";

/**
 * Truncate text to a reasonable length for meta descriptions
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length (default: 160)
 * @returns {string} - Truncated text
 */
const truncateDescription = (text, maxLength = 160) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;

  // Find the last complete sentence within the limit
  const truncated = text.substring(0, maxLength);
  const lastSentenceEnd = Math.max(
    truncated.lastIndexOf("."),
    truncated.lastIndexOf("!"),
    truncated.lastIndexOf("?")
  );

  if (lastSentenceEnd > maxLength * 0.7) {
    return text.substring(0, lastSentenceEnd + 1);
  }

  // If no good sentence break, truncate at word boundary
  const lastSpace = truncated.lastIndexOf(" ");
  return text.substring(0, lastSpace) + "...";
};

/**
 * Get current page URL
 * @returns {string} - Current page URL
 */
export const getCurrentUrl = () => {
  if (typeof window !== "undefined") {
    return window.location.href;
  }
  return "";
};

/**
 * Get current page path
 * @returns {string} - Current page path
 */
export const getCurrentPath = () => {
  if (typeof window !== "undefined") {
    return window.location.pathname;
  }
  return "";
};

/**
 * Generate page-specific metadata based on route
 * @param {string} pathname - Current pathname
 * @param {Object} pageData - Page-specific data (movie, user, etc.)
 * @returns {Object} - Meta tag data
 */
export const generatePageMetadata = (pathname, pageData = {}) => {
  const baseUrl = "https://theshortfilmshowcase.com";
  const currentUrl = getCurrentUrl();

  // Default metadata
  let metadata = {
    title: "The Short Film Show – Discover brilliant short films",
    description:
      "Free, curated and updated weekly. Watch dramas, comedies, docs and more.",
    image: `${baseUrl}/Logo.png`,
    url: currentUrl,
    type: "website",
    siteName: "The Short Film Show",
  };

  // Route-specific metadata
  if (pathname.startsWith("/player/")) {
    // Video player page
    const videoId = pathname.split("/player/")[1];
    if (videoId && pageData.movie) {
      metadata = {
        title: `${
          pageData.movie.project?.title || "Short Film"
        } - The Short Film Show`,
        description:
          truncateDescription(pageData.movie.project?.synopsis) ||
          `Watch this exclusive short film on The Short Film Showcase. Experience premium quality streaming and discover amazing stories from talented filmmakers worldwide.`,
        image:
          pageData.movie.banner?.url ||
          pageData.movie.thumbnail?.url ||
          pageData.movie.poster?.url ||
          `${baseUrl}/Logo.png`,
        url: currentUrl,
        type: "video.other",
        siteName: "The Short Film Show",
      };
    } else if (videoId) {
      // Extract video info from URL
      try {
        const decodedVideoId = decodeURIComponent(videoId);
        const urlObj = new URL(decodedVideoId);
        const extractedVideoId =
          urlObj.pathname.split("/")[urlObj.pathname.split("/").length - 2];

        metadata = {
          title: `Short Film ${extractedVideoId.substring(
            0,
            8
          )} - The Short Film Show`,
          description: `Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with ${
            urlObj.hostname
          } CDN delivery. Film ID: ${extractedVideoId.substring(
            0,
            8
          )} - A unique cinematic experience featuring talented filmmakers from around the world.`,
          image: `${urlObj.origin}${urlObj.pathname.substring(
            0,
            urlObj.pathname.lastIndexOf("/")
          )}/thumbnail.jpg`,
          url: currentUrl,
          type: "video.other",
          siteName: "The Short Film Show",
        };
      } catch (error) {
        console.error("Error processing video URL:", error);
      }
    }
  } else if (pathname.startsWith("/browse/")) {
    // Browse page with specific movie
    const movieId = pathname.split("/browse/")[1];
    if (pageData.movie) {
      metadata = {
        title: `${
          pageData.movie.project?.title || "Browse Short Films"
        } - The Short Film Show`,
        description:
          truncateDescription(pageData.movie.project?.synopsis) ||
          `Discover and watch ${
            pageData.movie.project?.title || "this amazing short film"
          } on The Short Film Showcase. Free, curated and updated weekly.`,
        image:
          pageData.movie.banner?.url ||
          pageData.movie.thumbnail?.url ||
          `${baseUrl}/Logo.png`,
        url: currentUrl,
        type: "website",
        siteName: "The Short Film Show",
      };
    } else {
      metadata = {
        title: "Browse Short Films - The Short Film Show",
        description:
          "Browse our curated collection of short films. Free, updated weekly with dramas, comedies, docs and more.",
        image: `${baseUrl}/Logo.png`,
        url: currentUrl,
        type: "website",
        siteName: "The Short Film Show",
      };
    }
  } else if (pathname.startsWith("/categories/")) {
    // Category page
    const categorySlug = pathname.split("/categories/")[1];
    metadata = {
      title: `${
        categorySlug
          ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1)
          : "Categories"
      } - The Short Film Show`,
      description: `Explore ${
        categorySlug || "short film"
      } category on The Short Film Showcase. Free, curated and updated weekly.`,
      image: `${baseUrl}/Logo.png`,
      url: currentUrl,
      type: "website",
      siteName: "The Short Film Show",
    };
  } else if (pathname === "/home" || pathname === "/") {
    // Home page
    metadata = {
      title: "The Short Film Show – Discover brilliant short films",
      description:
        "Free, curated and updated weekly. Watch dramas, comedies, docs and more.",
      image: `${baseUrl}/Logo.png`,
      url: currentUrl,
      type: "website",
      siteName: "The Short Film Show",
    };
  } else if (pathname.startsWith("/filmmaker")) {
    // Filmmaker dashboard
    metadata = {
      title: "Filmmaker Dashboard - The Short Film Show",
      description:
        "Submit and manage your short films on The Short Film Showcase. Join our community of talented filmmakers.",
      image: `${baseUrl}/Logo.png`,
      url: currentUrl,
      type: "website",
      siteName: "The Short Film Show",
    };
  } else if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/register")
  ) {
    // Auth pages
    metadata = {
      title: `${
        pathname.includes("login") ? "Login" : "Sign Up"
      } - The Short Film Show`,
      description: `${
        pathname.includes("login") ? "Sign in" : "Join"
      } The Short Film Showcase to watch and submit amazing short films.`,
      image: `${baseUrl}/Logo.png`,
      url: currentUrl,
      type: "website",
      siteName: "The Short Film Show",
    };
  }

  return metadata;
};

/**
 * Update meta tags dynamically
 * @param {Object} metadata - Meta tag data
 */
export const updateMetaTags = (metadata) => {
  if (typeof document === "undefined") return;

  if (!metadata || typeof metadata !== "object") {
    console.error("Invalid metadata provided to updateMetaTags:", metadata);
    return;
  }

  try {
    // Update page title
    if (metadata.title) {
      document.title = metadata.title;
    }

    // Helper function to set meta tag
    const setMetaTag = (attr, key, value) => {
      if (!value) return; // Skip empty values

      try {
        // Use proper CSS selector syntax
        let element = document.head.querySelector(`meta[${attr}="${key}"]`);
        if (!element) {
          element = document.createElement("meta");
          element.setAttribute(attr, key);
          document.head.appendChild(element);
        }
        element.setAttribute("content", value);
      } catch (error) {
        console.error(`Error setting meta tag ${attr}="${key}":`, error);
      }
    };

    // Update Open Graph tags
    setMetaTag("property", "og:title", metadata.title);
    setMetaTag("property", "og:description", metadata.description);
    setMetaTag("property", "og:image", metadata.image);
    setMetaTag("property", "og:url", metadata.url);
    setMetaTag("property", "og:type", metadata.type);
    setMetaTag("property", "og:site_name", metadata.siteName);

    // Update Twitter Card tags
    setMetaTag("name", "twitter:title", metadata.title);
    setMetaTag("name", "twitter:description", metadata.description);
    setMetaTag("name", "twitter:image", metadata.image);

    // Update SEO meta tags
    setMetaTag("name", "description", metadata.description);

    // Update canonical URL
    if (metadata.url) {
      try {
        let canonicalLink = document.head.querySelector(
          'link[rel="canonical"]'
        );
        if (!canonicalLink) {
          canonicalLink = document.createElement("link");
          canonicalLink.rel = "canonical";
          document.head.appendChild(canonicalLink);
        }
        canonicalLink.href = metadata.url;
      } catch (error) {
        console.error("Error setting canonical URL:", error);
      }
    }
  } catch (error) {
    console.error("Error updating meta tags:", error);
  }
};

/**
 * Initialize dynamic meta tags for the current page
 * @param {Object} pageData - Page-specific data
 */
export const initializeMetaTags = (pageData = {}) => {
  const pathname = getCurrentPath();
  const metadata = generatePageMetadata(pathname, pageData);
  updateMetaTags(metadata);
  return metadata;
};

/**
 * Hook for React components to use dynamic meta tags
 * @param {Object} pageData - Page-specific data
 * @returns {Object} - Current metadata
 */
export const useDynamicMetaTags = (pageData = {}) => {
  const [metadata, setMetadata] = React.useState(null);

  // Create a stable reference for the movie ID to prevent infinite loops
  const movieId = pageData?.movie?._id || pageData?.movie?.id || null;
  const movieTitle = pageData?.movie?.project?.title || null;
  const movieImage =
    pageData?.movie?.banner?.url ||
    pageData?.movie?.thumbnail?.url ||
    pageData?.movie?.poster?.url ||
    null;

  React.useEffect(() => {
    try {
      const pathname = getCurrentPath();
      const newMetadata = generatePageMetadata(pathname, pageData);
      updateMetaTags(newMetadata);
      setMetadata(newMetadata);
    } catch (error) {
      console.error("Error in useDynamicMetaTags:", error);
    }
  }, [movieId, movieTitle, movieImage]); // Use stable primitive values instead of the entire object

  return metadata;
};
