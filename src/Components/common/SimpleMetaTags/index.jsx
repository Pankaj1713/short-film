import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMovieContext } from '../../../Context/MovieContext';

/**
 * Simple Meta Tags Component
 * A minimal, safe implementation for updating meta tags
 */
export default function SimpleMetaTags({ pageData = {} }) {
  const location = useLocation();
  const { currentMovie } = useMovieContext();

  useEffect(() => {
    // Add a small delay to ensure the page is ready
    const timer = setTimeout(() => {
      try {
        // Simple meta tag updates without complex logic
        const currentUrl = window.location.href;
        const baseUrl = 'https://theshortfilmshowcase.com';
        
        // Default metadata
        let title = 'The Short Film Show – Discover brilliant short films';
        let description = 'Free, curated and updated weekly. Watch dramas, comedies, docs and more.';
        let image = `${baseUrl}/Logo.png`;
        
        // Use currentMovie from context or pageData
        const movie = currentMovie || pageData.movie;
        
        // Update based on route and available data
        if (location.pathname.startsWith('/player/')) {
          if (movie) {
            title = `${movie.project?.title || 'Short Film'} - The Short Film Show`;
            description = movie.project?.synopsis || 'Watch this exclusive short film on The Short Film Showcase.';
            image = movie.banner?.url || movie.thumbnail?.url || movie.poster?.url || image;
          } else {
            title = 'Short Film - The Short Film Show';
            description = 'Watch this exclusive short film on The Short Film Showcase.';
          }
        } else if (location.pathname.startsWith('/browse/')) {
          if (movie) {
            title = `${movie.project?.title || 'Browse Short Films'} - The Short Film Show`;
            description = movie.project?.synopsis || `Discover and watch ${movie.project?.title || 'this amazing short film'} on The Short Film Showcase.`;
            image = movie.banner?.url || movie.thumbnail?.url || movie.poster?.url || image;
          } else {
            title = 'Browse Short Films - The Short Film Show';
            description = 'Discover amazing short films on The Short Film Showcase.';
          }
        }
        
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
        setMetaTag('property', 'og:url', currentUrl);
        setMetaTag('name', 'twitter:title', title);
        setMetaTag('name', 'twitter:description', description);
        setMetaTag('name', 'twitter:image', image);
        setMetaTag('name', 'description', description);
        
        // Update canonical URL
        try {
          let canonicalLink = document.head.querySelector('link[rel="canonical"]');
          if (!canonicalLink) {
            canonicalLink = document.createElement('link');
            canonicalLink.rel = 'canonical';
            document.head.appendChild(canonicalLink);
          }
          canonicalLink.href = currentUrl;
        } catch (error) {
          console.warn('Could not set canonical URL:', error);
        }
        
      } catch (error) {
        console.warn('Error updating simple meta tags:', error);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [location.pathname, pageData, currentMovie]);

  return null;
}
