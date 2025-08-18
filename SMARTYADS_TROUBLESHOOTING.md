# SmartyAds Integration Troubleshooting

## Current Issue

The SmartyAds script URLs are failing to load, which could be due to:

1. **Service Unavailability**: The SmartyAds CDN might be down or the URLs have changed
2. **Account Setup**: Your SmartyAds account might need additional configuration
3. **Domain Restrictions**: Your domain might not be whitelisted for the placement ID

## Steps to Fix SmartyAds

### 1. Verify Your SmartyAds Account

- Log into your SmartyAds dashboard
- Verify your placement ID (currently using: 8752)
- Check if your domain is whitelisted
- Ensure your account is active and approved

### 2. Contact SmartyAds Support

- Reach out to SmartyAds support to verify:
  - Correct script URL for outstream ads
  - Your placement ID configuration
  - Domain whitelisting status
  - Any account-specific requirements

### 3. Alternative Script URLs to Try

If SmartyAds provides different URLs, update the `scriptUrls` array in the component:
\`\`\`javascript
const scriptUrls = [
"YOUR_CORRECT_SMARTYADS_URL_HERE",
// ... other URLs
]
\`\`\`

### 4. Test Your VAST URL

Test your VAST URL directly in a browser:
\`\`\`
https://n1.smartyads.com/?c=v&m=api&res=vast&placementId=8752&host=YOUR_DOMAIN&ip=CLIENT_IP&gdpr=0&gdpr_consent=&gpp=&gpp_sid=&coppa=0&wPlayer=640&hPlayer=360
\`\`\`

## Current Fallback Solution

The component now includes Google IMA SDK as a fallback, which provides:

- Reliable ad serving with Google's infrastructure
- Test ads for development
- Better error handling and debugging

## ads.txt Verification

Ensure your `public/ads.txt` file is accessible at:
`https://yourdomain.com/ads.txt`
