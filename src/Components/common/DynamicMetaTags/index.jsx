import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { generatePageMetadata, updateMetaTags } from '../../../Utils/dynamicMetaTags';

/**
 * Dynamic Meta Tags Component
 * Automatically updates meta tags based on current route and page data
 */
export default function DynamicMetaTags({ pageData = {} }) {
  const [isReady, setIsReady] = useState(false);
  console.log("Dynaic",pageData);
  const location = useLocation();

  useEffect(() => {
    // Wait for router to be ready
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    try {
      // Generate metadata based on current route and page data
      const metadata = generatePageMetadata(location.pathname, pageData);
      
      // Update meta tags
      updateMetaTags(metadata);
    } catch (error) {
      console.error('Error updating meta tags:', error);
    }
  }, [isReady, location.pathname, pageData]);

  // This component doesn't render anything
  return null;
}

/**
 * Hook for using dynamic meta tags in functional components
 * @param {Object} pageData - Page-specific data
 * @returns {Object} - Current metadata
 */
export const useDynamicMetaTags = (pageData = {}) => {
  const location = useLocation();
  const [metadata, setMetadata] = useState(null);

  useEffect(() => {
    try {
      const newMetadata = generatePageMetadata(location.pathname, pageData);
      updateMetaTags(newMetadata);
      setMetadata(newMetadata);
    } catch (error) {
      console.error('Error in useDynamicMetaTags:', error);
    }
  }, [location.pathname, pageData]);

  return metadata;
};
