/**
 * Social Media Meta Tag Handler
 * Handles dynamic meta tag generation for social media crawlers
 */

/**
 * Check if the request is from a social media crawler
 * @param {string} userAgent - The user agent string
 * @returns {boolean} - True if from social media crawler
 */
export const isSocialMediaCrawler = (userAgent) => {
  if (!userAgent) return false;
  
  const socialCrawlers = [
    'facebookexternalhit',
    'facebookcatalog',
    'twitterbot',
    'linkedinbot',
    'whatsapp',
    'telegrambot',
    'skypeuripreview',
    'slackbot',
    'discordbot',
    'viberbot',
    'linebot',
    'kakaotalk-scrap',
    'pinterest',
    'instagram',
    'snapchat',
    'tiktok'
  ];
  
  const lowerUserAgent = userAgent.toLowerCase();
  return socialCrawlers.some(crawler => lowerUserAgent.includes(crawler));
};

/**
 * Extract video ID from URL path
 * @param {string} url - The URL to extract video ID from
 * @returns {string|null} - The video ID or null
 */
export const extractVideoIdFromUrl = (url) => {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/');
    
    // Look for video player route pattern: /player/:videoId
    const playerIndex = pathParts.findIndex(part => part === 'player');
    if (playerIndex !== -1 && pathParts[playerIndex + 1]) {
      return decodeURIComponent(pathParts[playerIndex + 1]);
    }
    
    // Look for browse route pattern: /browse/:id
    const browseIndex = pathParts.findIndex(part => part === 'browse');
    if (browseIndex !== -1 && pathParts[browseIndex + 1]) {
      return pathParts[browseIndex + 1];
    }
    
    return null;
  } catch (error) {
    console.error('Error extracting video ID from URL:', error);
    return null;
  }
};

/**
 * Generate meta tags for social media sharing
 * @param {string} url - The current URL
 * @param {string} userAgent - The user agent string
 * @param {Object} movieData - Optional movie data
 * @returns {Object} - Meta tag data
 */
export const generateSocialMetaTags = (url, userAgent, movieData = null) => {
  const isCrawler = isSocialMediaCrawler(userAgent);
  const videoId = extractVideoIdFromUrl(url);
  
  // Default meta tags
  let metaTags = {
    title: "The Short Film Show – Discover brilliant short films",
    description: "Free, curated and updated weekly. Watch dramas, comedies, docs and more.",
    image: "https://theshortfilmshowcase.com/Logo.png",
    url: url,
    type: "website",
    siteName: "The Short Film Show"
  };
  
  // If it's a video player URL and we have video data
  if (videoId && movieData) {
    metaTags = {
      title: movieData.title || `Short Film ${videoId.substring(0, 8)} - The Short Film Show`,
      description: movieData.description || `Watch this exclusive short film on The Short Film Showcase. Experience premium quality streaming and discover amazing stories from talented filmmakers worldwide.`,
      image: movieData.banner?.url || movieData.thumbnail?.url || "https://theshortfilmshowcase.com/Logo.png",
      url: url,
      type: "video.other",
      siteName: "The Short Film Show"
    };
  }
  
  // If it's a video player URL but no movie data, try to extract from URL
  if (videoId && !movieData) {
    try {
      const decodedVideoId = decodeURIComponent(videoId);
      const urlObj = new URL(decodedVideoId);
      const pathParts = urlObj.pathname.split('/');
      const extractedVideoId = pathParts[pathParts.length - 2];
      
      metaTags = {
        title: `Short Film ${extractedVideoId.substring(0, 8)} - The Short Film Show`,
        description: `Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with ${urlObj.hostname} CDN delivery. Film ID: ${extractedVideoId.substring(0, 8)} - A unique cinematic experience featuring talented filmmakers from around the world.`,
        image: `${urlObj.origin}${urlObj.pathname.substring(0, urlObj.pathname.lastIndexOf('/'))}/thumbnail.jpg`,
        url: url,
        type: "video.other",
        siteName: "The Short Film Show"
      };
    } catch (error) {
      console.error('Error processing video URL:', error);
    }
  }
  
  return metaTags;
};

/**
 * Generate HTML meta tags string
 * @param {Object} metaTags - Meta tag data
 * @returns {string} - HTML meta tags string
 */
export const generateMetaTagsHTML = (metaTags) => {
  return `
    <meta property="og:title" content="${metaTags.title}" />
    <meta property="og:description" content="${metaTags.description}" />
    <meta property="og:image" content="${metaTags.image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:alt" content="${metaTags.title}" />
    <meta property="og:url" content="${metaTags.url}" />
    <meta property="og:type" content="${metaTags.type}" />
    <meta property="og:site_name" content="${metaTags.siteName}" />
    <meta property="og:locale" content="en_US" />
    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${metaTags.title}" />
    <meta name="twitter:description" content="${metaTags.description}" />
    <meta name="twitter:image" content="${metaTags.image}" />
    <meta name="twitter:image:alt" content="${metaTags.title}" />
    <meta name="twitter:site" content="@shortfilmshow" />
    <meta name="twitter:creator" content="@shortfilmshow" />
    
    <meta name="description" content="${metaTags.description}" />
    <meta name="keywords" content="short films, independent cinema, drama, comedy, documentary, streaming, free movies" />
    <meta name="author" content="${metaTags.siteName}" />
    <meta name="robots" content="index, follow" />
    
    <title>${metaTags.title}</title>
  `;
};

/**
 * Handle social media crawler requests
 * @param {string} url - The current URL
 * @param {string} userAgent - The user agent string
 * @param {Object} movieData - Optional movie data
 * @returns {string|null} - HTML response for crawlers or null
 */
export const handleSocialMediaCrawler = (url, userAgent, movieData = null) => {
  if (!isSocialMediaCrawler(userAgent)) {
    return null;
  }
  
  const metaTags = generateSocialMetaTags(url, userAgent, movieData);
  const metaTagsHTML = generateMetaTagsHTML(metaTags);
  
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      ${metaTagsHTML}
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #000;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }
        .container {
          text-align: center;
          max-width: 600px;
          padding: 20px;
        }
        .logo {
          width: 200px;
          height: auto;
          margin-bottom: 20px;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
          color: #f6ae1b;
        }
        p {
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .cta {
          background: #f6ae1b;
          color: #000;
          padding: 15px 30px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: bold;
          display: inline-block;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <img src="${metaTags.image}" alt="${metaTags.title}" class="logo" />
        <h1>${metaTags.title}</h1>
        <p>${metaTags.description}</p>
        <a href="${url}" class="cta">Watch Now</a>
      </div>
    </body>
    </html>
  `;
};
