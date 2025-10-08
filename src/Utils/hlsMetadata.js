/**
 * HLS Metadata Extraction Utilities
 * Handles extraction of metadata, thumbnails, and other information from HLS streams
 */

/**
 * Extract metadata from HLS URL
 * @param {string} url - The HLS URL
 * @returns {Object|null} - Extracted metadata object or null if extraction fails
 */
export const extractMetadataFromUrl = (url) => {
  try {
    const decodedUrl = decodeURIComponent(url);
    const urlObj = new URL(decodedUrl);
    
    // Extract video ID from the URL path
    const pathParts = urlObj.pathname.split('/');
    const videoId = pathParts[pathParts.length - 2]; // Get the video ID from the path
    
    // Try to extract thumbnail URL from the same CDN
    const baseUrl = urlObj.origin + urlObj.pathname.substring(0, urlObj.pathname.lastIndexOf('/'));
    const thumbnailUrl = `${baseUrl}/thumbnail.jpg`;
    
    // Try alternative thumbnail formats
    const alternativeThumbnails = [
      `${baseUrl}/thumb.jpg`,
      `${baseUrl}/poster.jpg`,
      `${baseUrl}/preview.jpg`,
      `${baseUrl}/thumbnail.png`,
      `${baseUrl}/thumb.png`,
      `${baseUrl}/poster.png`,
      `${baseUrl}/cover.jpg`,
      `${baseUrl}/banner.jpg`,
      `${baseUrl}/image.jpg`
    ];
    
    // Extract more specific information from the URL structure
    const urlSegments = urlObj.pathname.split('/').filter(segment => segment);
    const lastSegment = urlSegments[urlSegments.length - 1];
    const videoFolder = urlSegments[urlSegments.length - 2];
    
    // Try to extract meaningful title from video ID or folder name
    const extractTitleFromId = (id) => {
      if (!id) return null;
      
      // Remove common prefixes/suffixes
      let cleanId = id.replace(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i, '');
      
      // If it's a UUID, try to make it more readable
      if (id.match(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i)) {
        return `Short Film ${id.substring(0, 8)}`;
      }
      
      // If it contains readable text, use it
      if (cleanId && cleanId.length > 3) {
        return cleanId.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      }
      
      return `Video ${id.substring(0, 8)}`;
    };
    
    return {
      videoId,
      videoFolder,
      thumbnailUrl,
      alternativeThumbnails,
      baseUrl,
      originalUrl: decodedUrl,
      cdn: urlObj.hostname,
      protocol: urlObj.protocol,
      extractedTitle: extractTitleFromId(videoId),
      urlSegments
    };
  } catch (error) {
    console.error('Error extracting metadata from URL:', error);
    return null;
  }
};

/**
 * Check if a thumbnail URL exists
 * @param {string} url - The thumbnail URL to check
 * @returns {Promise<boolean>} - True if thumbnail exists, false otherwise
 */
export const checkThumbnailExists = async (url) => {
  try {
    const response = await fetch(url, { 
      method: 'HEAD',
      mode: 'cors',
      cache: 'no-cache'
    });
    return response.ok;
  } catch (error) {
    return false;
  }
};

/**
 * Find the first available thumbnail from a list of URLs
 * @param {string[]} urls - Array of thumbnail URLs to check
 * @returns {Promise<string|null>} - First available thumbnail URL or null
 */
export const findAvailableThumbnail = async (urls) => {
  for (const url of urls) {
    if (await checkThumbnailExists(url)) {
      return url;
    }
  }
  return null;
};

/**
 * Generate thumbnail from video element
 * @param {HTMLVideoElement} video - The video element
 * @param {Object} options - Options for thumbnail generation
 * @returns {Promise<string>} - Data URL of the generated thumbnail
 */
export const generateVideoThumbnail = (video, options = {}) => {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      const {
        width = 320,
        height = 180,
        quality = 0.8,
        timeOffset = 0
      } = options;
      
      canvas.width = width;
      canvas.height = height;
      
      // Set video time if specified
      if (timeOffset > 0 && timeOffset < video.duration) {
        video.currentTime = timeOffset;
      }
      
      // Draw video frame to canvas
      ctx.drawImage(video, 0, 0, width, height);
      
      // Convert to data URL
      const thumbnailDataUrl = canvas.toDataURL('image/jpeg', quality);
      resolve(thumbnailDataUrl);
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Extract video information from HLS manifest
 * @param {string} manifestUrl - The HLS manifest URL
 * @returns {Promise<Object|null>} - Video information or null if extraction fails
 */
export const extractVideoInfoFromManifest = async (manifestUrl) => {
  try {
    const response = await fetch(manifestUrl);
    const manifestText = await response.text();
    
    const lines = manifestText.split('\n');
    const info = {
      duration: null,
      segments: [],
      qualityLevels: []
    };
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (line.startsWith('#EXTINF:')) {
        const duration = parseFloat(line.split(':')[1].split(',')[0]);
        info.duration = (info.duration || 0) + duration;
      }
      
      if (line.startsWith('#EXT-X-STREAM-INF:')) {
        const qualityMatch = line.match(/RESOLUTION=(\d+x\d+)/);
        if (qualityMatch) {
          info.qualityLevels.push(qualityMatch[1]);
        }
      }
      
      if (line.endsWith('.ts') || line.endsWith('.m4s')) {
        info.segments.push(line);
      }
    }
    
    return info;
  } catch (error) {
    console.error('Error extracting video info from manifest:', error);
    return null;
  }
};

/**
 * Generate dynamic description based on video metadata
 * @param {Object} extracted - Extracted metadata
 * @param {Object} movieData - Movie data from application
 * @returns {string} - Dynamic description
 */
const generateDynamicDescription = (extracted, movieData) => {
  if (movieData?.description) {
    return movieData.description;
  }
  
  const videoId = extracted?.videoId;
  const cdn = extracted?.cdn;
  const videoFolder = extracted?.videoFolder;
  
  // Create more specific descriptions based on available data
  if (videoId && cdn) {
    const shortId = videoId.substring(0, 8);
    return `Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with ${cdn} CDN delivery. Film ID: ${shortId} - A unique cinematic experience featuring talented filmmakers from around the world.`;
  }
  
  if (videoId) {
    const shortId = videoId.substring(0, 8);
    return `Discover this amazing short film on The Short Film Showcase. A unique cinematic experience with ID ${shortId} - showcasing creative storytelling and innovative filmmaking techniques.`;
  }
  
  if (videoFolder) {
    return `Watch this exclusive short film on The Short Film Showcase. Experience premium quality streaming from our curated collection of ${videoFolder} films.`;
  }
  
  return "Watch this exclusive short film on The Short Film Showcase. Experience premium quality streaming and discover amazing stories from talented filmmakers worldwide.";
};

/**
 * Create a unique video identifier for better tracking
 * @param {Object} extracted - Extracted metadata
 * @returns {string} - Unique video identifier
 */
const createVideoIdentifier = (extracted) => {
  if (!extracted?.videoId) return 'unknown-video';
  
  const shortId = extracted.videoId.substring(0, 8);
  const cdn = extracted.cdn ? extracted.cdn.split('.')[0] : 'cdn';
  
  return `${cdn}-${shortId}`;
};

/**
 * Generate dynamic title based on video metadata
 * @param {Object} extracted - Extracted metadata
 * @param {Object} movieData - Movie data from application
 * @returns {string} - Dynamic title
 */
const generateDynamicTitle = (extracted, movieData) => {
  if (movieData?.title) {
    return movieData.title;
  }
  
  if (extracted?.extractedTitle) {
    return extracted.extractedTitle;
  }
  
  if (extracted?.videoId) {
    const shortId = extracted.videoId.substring(0, 8);
    const videoIdentifier = createVideoIdentifier(extracted);
    
    // Create more descriptive titles based on video ID patterns
    if (extracted.videoId.match(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i)) {
      return `Short Film ${shortId} - Exclusive Content`;
    }
    
    return `Short Film ${shortId}`;
  }
  
  return "Exclusive Short Film";
};

/**
 * Create a comprehensive metadata object for a video
 * @param {string} hlsUrl - The HLS URL
 * @param {Object} movieData - Optional movie data from the application
 * @returns {Promise<Object>} - Comprehensive metadata object
 */
export const createVideoMetadata = async (hlsUrl, movieData = null) => {
  const extracted = extractMetadataFromUrl(hlsUrl);
  
  if (!extracted) {
    return {
      title: movieData?.title || "Exclusive Short Film",
      description: movieData?.description || "Watch this exclusive short film on The Short Film Showcase.",
      thumbnail: movieData?.banner?.url || movieData?.thumbnail?.url || null,
      videoId: null,
      cdn: null,
      originalUrl: hlsUrl,
      extracted: false
    };
  }
  
  // Try to find available thumbnail
  const thumbnailUrls = [extracted.thumbnailUrl, ...extracted.alternativeThumbnails];
  const availableThumbnail = await findAvailableThumbnail(thumbnailUrls);
  
  // Generate dynamic metadata
  const dynamicTitle = generateDynamicTitle(extracted, movieData);
  const dynamicDescription = generateDynamicDescription(extracted, movieData);
  const videoIdentifier = createVideoIdentifier(extracted);
  
  return {
    title: dynamicTitle,
    description: dynamicDescription,
    thumbnail: movieData?.banner?.url || movieData?.thumbnail?.url || availableThumbnail,
    videoId: extracted.videoId,
    videoIdentifier: videoIdentifier,
    videoFolder: extracted.videoFolder,
    cdn: extracted.cdn,
    baseUrl: extracted.baseUrl,
    originalUrl: extracted.originalUrl,
    extracted: true,
    extractedTitle: extracted.extractedTitle,
    urlSegments: extracted.urlSegments,
    // Additional metadata for better social sharing
    siteName: "The Short Film Showcase",
    type: "video.other",
    locale: "en_US",
    // Timestamp for cache busting
    generatedAt: new Date().toISOString()
  };
};
