# Dynamic Metadata Examples

## How Dynamic Metadata Works

The enhanced video player now generates **unique, dynamic metadata** for each video URL you share. Here's how it works:

### Example 1: Your Provided URL
**URL:** `https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/playlist.m3u8`

**Generated Metadata:**
- **Title:** `Short Film 760c6240 - Exclusive Content`
- **Description:** `Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with vz-6c601f31-413.b-cdn.net CDN delivery. Film ID: 760c6240 - A unique cinematic experience featuring talented filmmakers from around the world.`
- **Thumbnail:** `https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/thumbnail.jpg`
- **Video ID:** `760c6240-ec22-410f-852d-4651d363c720`
- **Unique Identifier:** `vz-6c601f31-413-760c6240`

### Example 2: Different Video URL
**URL:** `https://cdn.example.com/abc123-def456-ghi789/playlist.m3u8`

**Generated Metadata:**
- **Title:** `Short Film abc123de - Exclusive Content`
- **Description:** `Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with cdn.example.com CDN delivery. Film ID: abc123de - A unique cinematic experience featuring talented filmmakers from around the world.`
- **Thumbnail:** `https://cdn.example.com/abc123-def456-ghi789/thumbnail.jpg`
- **Video ID:** `abc123-def456-ghi789`
- **Unique Identifier:** `cdn-abc123de`

### Example 3: Video with Readable Folder Name
**URL:** `https://stream.example.com/drama/romantic-story-2024/playlist.m3u8`

**Generated Metadata:**
- **Title:** `Romantic Story 2024`
- **Description:** `Watch this exclusive short film on The Short Film Showcase. Experience premium quality streaming from our curated collection of drama films.`
- **Thumbnail:** `https://stream.example.com/drama/romantic-story-2024/thumbnail.jpg`
- **Video ID:** `romantic-story-2024`
- **Unique Identifier:** `stream-romantic`

## Dynamic Meta Tags Generated

For each video, the system generates comprehensive meta tags:

### Open Graph Tags
```html
<meta property="og:title" content="Short Film 760c6240 - Exclusive Content" />
<meta property="og:description" content="Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with vz-6c601f31-413.b-cdn.net CDN delivery. Film ID: 760c6240 - A unique cinematic experience featuring talented filmmakers from around the world." />
<meta property="og:image" content="https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/thumbnail.jpg" />
<meta property="og:type" content="video.other" />
<meta property="og:url" content="https://theshortfilmshowcase.com/player/https%3A%2F%2Fvz-6c601f31-413.b-cdn.net%2F760c6240-ec22-410f-852d-4651d363c720%2Fplaylist.m3u8" />
<meta property="og:site_name" content="The Short Film Showcase" />
```

### Twitter Card Tags
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Short Film 760c6240 - Exclusive Content" />
<meta name="twitter:description" content="Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with vz-6c601f31-413.b-cdn.net CDN delivery. Film ID: 760c6240 - A unique cinematic experience featuring talented filmmakers from around the world." />
<meta name="twitter:image" content="https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/thumbnail.jpg" />
```

### SEO Meta Tags
```html
<meta name="description" content="Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with vz-6c601f31-413.b-cdn.net CDN delivery. Film ID: 760c6240 - A unique cinematic experience featuring talented filmmakers from around the world." />
<meta name="keywords" content="short film, cinema, 760c6240-ec22-410f-852d-4651d363c720, streaming, The Short Film Showcase" />
<meta name="video-id" content="760c6240-ec22-410f-852d-4651d363c720" />
```

### Schema.org Structured Data
```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Short Film 760c6240 - Exclusive Content",
  "description": "Watch this exclusive short film on The Short Film Showcase. Experience high-quality streaming with vz-6c601f31-413.b-cdn.net CDN delivery. Film ID: 760c6240 - A unique cinematic experience featuring talented filmmakers from around the world.",
  "thumbnailUrl": "https://vz-6c601f31-413.b-cdn.net/760c6240-ec22-410f-852d-4651d363c720/thumbnail.jpg",
  "uploadDate": "2024-01-15T10:30:00.000Z",
  "contentUrl": "https://theshortfilmshowcase.com/player/https%3A%2F%2Fvz-6c601f31-413.b-cdn.net%2F760c6240-ec22-410f-852d-4651d363c720%2Fplaylist.m3u8",
  "publisher": {
    "@type": "Organization",
    "name": "The Short Film Showcase",
    "url": "https://theshortfilmshowcase.com"
  }
}
```

## Key Features

### 1. **Unique Titles for Each Video**
- Extracts video ID from URL
- Creates readable titles like "Short Film 760c6240 - Exclusive Content"
- Handles UUIDs and readable folder names

### 2. **Dynamic Descriptions**
- Includes CDN information
- References specific video ID
- Maintains consistent branding

### 3. **Automatic Thumbnail Discovery**
- Checks multiple thumbnail formats
- Falls back to generated thumbnails
- Provides alt text for accessibility

### 4. **Comprehensive Meta Tags**
- Open Graph for Facebook/LinkedIn
- Twitter Cards for Twitter
- SEO meta tags for search engines
- Schema.org structured data

### 5. **Social Sharing Optimization**
- Large image cards when thumbnails available
- Fallback to summary cards
- Proper image dimensions and types

## Testing the Implementation

1. **Visit the test page:** `/metadata-test`
2. **Enter different HLS URLs** to see dynamic metadata generation
3. **Check browser developer tools** to see generated meta tags
4. **Test social sharing** on Facebook, Twitter, LinkedIn
5. **Verify SEO** with Google's Rich Results Test

## Benefits

- ✅ **Unique metadata for each video**
- ✅ **Better social media sharing**
- ✅ **Improved SEO rankings**
- ✅ **Professional appearance**
- ✅ **Automatic thumbnail handling**
- ✅ **Fallback support for missing data**

Each video URL now generates completely unique and dynamic metadata, making your shared links look professional and engaging on all platforms!
