/**
 * Simple Meta Tags Handler
 * A minimal, safe implementation for updating meta tags
 */

/**
 * Update page title and basic meta tags
 * @param {string} title - Page title
 * @param {string} description - Page description
 * @param {string} image - Page image URL
 * @param {string} url - Page URL
 */
export const updateSimpleMetaTags = (title, description, image, url) => {
  if (typeof document === 'undefined') return;

  try {
    // Update page title
    if (title) {
      document.title = title;
    }

    // Helper function to safely set meta tag
    const setMetaTag = (attr, key, value) => {
      if (!value) return;
      
      try {
        let element = document.head.querySelector(`${attr}="${key}"`);
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute(attr, key);
          document.head.appendChild(element);
        }
        element.setAttribute('content', value);
      } catch (error) {
        console.warn(`Could not set meta tag ${attr}="${key}":`, error);
      }
    };

    // Update basic meta tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', url);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);
    setMetaTag('name', 'description', description);

    // Update canonical URL
    if (url) {
      try {
        let canonicalLink = document.head.querySelector('link[rel="canonical"]');
        if (!canonicalLink) {
          canonicalLink = document.createElement('link');
          canonicalLink.rel = 'canonical';
          document.head.appendChild(canonicalLink);
        }
        canonicalLink.href = url;
      } catch (error) {
        console.warn('Could not set canonical URL:', error);
      }
    }
  } catch (error) {
    console.warn('Error updating meta tags:', error);
  }
};

/**
 * Generate simple metadata for a page
 * @param {string} pathname - Current pathname
 * @param {Object} pageData - Page data
 * @returns {Object} - Simple metadata
 */
export const generateSimpleMetadata = (pathname, pageData = {}) => {
  const baseUrl = 'https://theshortfilmshowcase.com';
  const currentUrl = typeof window !== 'undefined' ? window.location.href : baseUrl;
  
  // Default metadata
  let metadata = {
    title: 'The Short Film Show – Discover brilliant short films',
    description: 'Free, curated and updated weekly. Watch dramas, comedies, docs and more.',
    image: `${baseUrl}/Logo.png`,
    url: currentUrl
  };

  // Video player page
  if (pathname.startsWith('/player/')) {
    const videoId = pathname.split('/player/')[1];
    if (pageData.movie) {
      metadata = {
        title: `${pageData.movie.title || 'Short Film'} - The Short Film Show`,
        description: pageData.movie.description || 'Watch this exclusive short film on The Short Film Showcase.',
        image: pageData.movie.banner?.url || pageData.movie.thumbnail?.url || metadata.image,
        url: currentUrl
      };
    } else if (videoId) {
      try {
        const decodedVideoId = decodeURIComponent(videoId);
        const urlObj = new URL(decodedVideoId);
        const extractedVideoId = urlObj.pathname.split('/')[urlObj.pathname.split('/').length - 2];
        
        metadata = {
          title: `Short Film ${extractedVideoId.substring(0, 8)} - The Short Film Show`,
          description: `Watch this exclusive short film on The Short Film Showcase. Film ID: ${extractedVideoId.substring(0, 8)}.`,
          image: `${urlObj.origin}${urlObj.pathname.substring(0, urlObj.pathname.lastIndexOf('/'))}/thumbnail.jpg`,
          url: currentUrl
        };
      } catch (error) {
        console.warn('Error processing video URL:', error);
      }
    }
  }
  // Browse page
  else if (pathname.startsWith('/browse/')) {
    if (pageData.movie) {
      metadata = {
        title: `${pageData.movie.title || 'Browse Short Films'} - The Short Film Show`,
        description: pageData.movie.description || `Discover and watch ${pageData.movie.title || 'this amazing short film'} on The Short Film Showcase.`,
        image: pageData.movie.banner?.url || pageData.movie.thumbnail?.url || metadata.image,
        url: currentUrl
      };
    }
  }

  return metadata;
};
