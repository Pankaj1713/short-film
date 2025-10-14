import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { generatePageMetadata } from '../../../Utils/dynamicMetaTags';

/**
 * Meta Tags Test Component
 * Shows current meta tags and allows testing different scenarios
 */
export default function MetaTagsTest() {
  const location = useLocation();
  const [currentMetaTags, setCurrentMetaTags] = useState(null);
  const [testMovie, setTestMovie] = useState({
    title: "Amazing Short Film",
    description: "A captivating short film that tells an incredible story.",
    banner: { url: "https://example.com/banner.jpg" },
    thumbnail: { url: "https://example.com/thumb.jpg" }
  });

  useEffect(() => {
    // Generate metadata for current page
    const metadata = generatePageMetadata(location.pathname, { movie: testMovie });
    setCurrentMetaTags(metadata);
  }, [location.pathname, testMovie]);

  const testScenarios = [
    {
      name: "Home Page",
      path: "/",
      data: {}
    },
    {
      name: "Video Player",
      path: "/player/https%3A%2F%2Fvz-6c601f31-413.b-cdn.net%2F760c6240-ec22-410f-852d-4651d363c720%2Fplaylist.m3u8",
      data: { movie: testMovie }
    },
    {
      name: "Browse Movie",
      path: "/browse/68d3a37beec57ddde4d5fafe",
      data: { movie: testMovie }
    },
    {
      name: "Category Page",
      path: "/categories/drama",
      data: {}
    },
    {
      name: "Filmmaker Dashboard",
      path: "/filmmaker",
      data: {}
    }
  ];

  const testScenario = (scenario) => {
    const metadata = generatePageMetadata(scenario.path, scenario.data);
    setCurrentMetaTags(metadata);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dynamic Meta Tags Test</h2>
      
      {/* Current Page Info */}
      <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-blue-800">Current Page</h3>
        <p className="text-sm text-blue-700">
          <strong>Path:</strong> {location.pathname}
        </p>
        <p className="text-sm text-blue-700">
          <strong>URL:</strong> {window.location.href}
        </p>
      </div>

      {/* Test Scenarios */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Test Different Scenarios</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testScenarios.map((scenario, index) => (
            <button
              key={index}
              onClick={() => testScenario(scenario)}
              className="p-4 bg-gray-100 hover:bg-gray-200 rounded-lg text-left transition-colors"
            >
              <h4 className="font-semibold text-gray-800">{scenario.name}</h4>
              <p className="text-sm text-gray-600 mt-1">{scenario.path}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Current Meta Tags */}
      {currentMetaTags && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Basic Information</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Title:</strong> {currentMetaTags.title}</div>
                <div><strong>Description:</strong> {currentMetaTags.description}</div>
                <div><strong>Type:</strong> {currentMetaTags.type}</div>
                <div><strong>Site Name:</strong> {currentMetaTags.siteName}</div>
                <div><strong>URL:</strong> {currentMetaTags.url}</div>
              </div>
            </div>

            {/* Image Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Image Information</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <strong>Image URL:</strong>
                  <div className="mt-1 p-2 bg-white rounded border text-xs break-all">
                    {currentMetaTags.image}
                  </div>
                </div>
                <div className="text-sm">
                  <strong>Preview:</strong>
                  <div className="mt-2">
                    <img
                      src={currentMetaTags.image}
                      alt="Meta tag image preview"
                      className="max-w-full h-32 object-cover rounded border"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="hidden text-red-500 text-xs">
                      Image failed to load
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Generated Meta Tags HTML */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Generated Meta Tags HTML</h3>
            <pre className="text-xs bg-white p-3 rounded border overflow-auto max-h-64">
{`<title>${currentMetaTags.title}</title>
<meta property="og:title" content="${currentMetaTags.title}" />
<meta property="og:description" content="${currentMetaTags.description}" />
<meta property="og:image" content="${currentMetaTags.image}" />
<meta property="og:url" content="${currentMetaTags.url}" />
<meta property="og:type" content="${currentMetaTags.type}" />
<meta property="og:site_name" content="${currentMetaTags.siteName}" />
<meta name="twitter:title" content="${currentMetaTags.title}" />
<meta name="twitter:description" content="${currentMetaTags.description}" />
<meta name="twitter:image" content="${currentMetaTags.image}" />
<meta name="description" content="${currentMetaTags.description}" />
<link rel="canonical" href="${currentMetaTags.url}" />`}
            </pre>
          </div>

          {/* Raw Metadata */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Raw Metadata Object</h3>
            <pre className="text-xs bg-white p-3 rounded border overflow-auto max-h-64">
              {JSON.stringify(currentMetaTags, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-green-800">How Dynamic Meta Tags Work:</h3>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• <strong>Canonical URL:</strong> Automatically set to current page URL</li>
          <li>• <strong>Open Graph Image:</strong> Dynamic based on page content (movie banner, thumbnail, or default logo)</li>
          <li>• <strong>Title:</strong> Page-specific titles with movie names, categories, etc.</li>
          <li>• <strong>Description:</strong> Dynamic descriptions based on page content</li>
          <li>• <strong>Type:</strong> Automatically set (website, video.other, etc.)</li>
          <li>• <strong>URL:</strong> Always matches the current page URL</li>
        </ul>
      </div>
    </div>
  );
}
