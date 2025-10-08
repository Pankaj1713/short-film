import { useState, useEffect } from 'react';
import { createVideoMetadata, extractMetadataFromUrl } from '../../../Utils/hlsMetadata';

/**
 * Test component to demonstrate HLS metadata extraction
 * This component can be used to test the metadata extraction functionality
 */
export default function MetadataTest() {
  const [testUrl, setTestUrl] = useState('');
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Test with the provided HLS URL
  useEffect(() => {
    const defaultUrl = 'https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/playlist.m3u8';
    setTestUrl(defaultUrl);
    handleExtractMetadata(defaultUrl);
  }, []);

  // Update page title when metadata changes
  useEffect(() => {
    if (metadata) {
      document.title = `${metadata.title} | The Short Film Showcase - Metadata Test`;
    }
  }, [metadata]);

  const handleExtractMetadata = async (url) => {
    if (!url) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const extractedMetadata = await createVideoMetadata(url);
      setMetadata(extractedMetadata);
    } catch (err) {
      setError(err.message);
      console.error('Error extracting metadata:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleExtractMetadata(testUrl);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">HLS Metadata Extraction Test</h2>
      
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-4">
          <input
            type="url"
            value={testUrl}
            onChange={(e) => setTestUrl(e.target.value)}
            placeholder="Enter HLS URL (e.g., https://example.com/video/playlist.m3u8)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Extracting...' : 'Extract Metadata'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <strong>Error:</strong> {error}
        </div>
      )}

      {metadata && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Basic Information</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Title:</strong> {metadata.title}</div>
                <div><strong>Video ID:</strong> {metadata.videoId || 'N/A'}</div>
                <div><strong>CDN:</strong> {metadata.cdn || 'N/A'}</div>
                <div><strong>Base URL:</strong> {metadata.baseUrl || 'N/A'}</div>
                <div><strong>Extracted:</strong> {metadata.extracted ? 'Yes' : 'No'}</div>
              </div>
            </div>

            {/* Thumbnail Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Thumbnail Information</h3>
              {metadata.thumbnail ? (
                <div className="space-y-3">
                  <div className="text-sm">
                    <strong>Thumbnail URL:</strong>
                    <div className="mt-1 p-2 bg-white rounded border text-xs break-all">
                      {metadata.thumbnail}
                    </div>
                  </div>
                  <div className="text-sm">
                    <strong>Preview:</strong>
                    <div className="mt-2">
                      <img
                        src={metadata.thumbnail}
                        alt="Thumbnail preview"
                        className="max-w-full h-32 object-cover rounded border"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <div className="hidden text-red-500 text-xs">
                        Thumbnail failed to load
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-500">No thumbnail available</div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Description</h3>
            <p className="text-sm text-gray-700">{metadata.description}</p>
          </div>

          {/* Dynamic Meta Tags Preview */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Dynamic Meta Tags Preview</h3>
            <div className="space-y-2 text-sm">
              <div><strong>Page Title:</strong> {metadata.title} | The Short Film Showcase</div>
              <div><strong>Meta Description:</strong> {metadata.description}</div>
              <div><strong>Open Graph Title:</strong> {metadata.title}</div>
              <div><strong>Open Graph Description:</strong> {metadata.description}</div>
              <div><strong>Open Graph Image:</strong> {metadata.thumbnail || 'No thumbnail available'}</div>
              <div><strong>Twitter Card:</strong> {metadata.thumbnail ? 'summary_large_image' : 'summary'}</div>
              <div><strong>Video ID:</strong> {metadata.videoId || 'N/A'}</div>
              <div><strong>CDN:</strong> {metadata.cdn || 'N/A'}</div>
            </div>
          </div>

          {/* Raw Metadata */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Raw Metadata</h3>
            <pre className="text-xs bg-white p-3 rounded border overflow-auto max-h-64">
              {JSON.stringify(metadata, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-blue-800">How it works:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Extracts video ID from the HLS URL path</li>
          <li>• Attempts to find thumbnail images in common formats (thumbnail.jpg, thumb.jpg, etc.)</li>
          <li>• Checks if thumbnail URLs are accessible</li>
          <li>• Generates fallback metadata when no movie data is available</li>
          <li>• Updates page meta tags for social sharing</li>
        </ul>
      </div>
    </div>
  );
}
