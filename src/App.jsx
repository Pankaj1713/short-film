import { ThemeProvider } from "@material-tailwind/react";
import React, { useEffect, useState } from "react";
import Router from "./router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import NotificationSetup from "./Firebase/NotificationSetup";
// import SimpleMetaTags from "./Components/common/SimpleMetaTags";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("App Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            padding: "20px",
            textAlign: "center",
            backgroundColor: "#000",
            color: "#fff",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          <h1 style={{ color: "#f6ae1b", marginBottom: "20px" }}>
            The Short Film Show
          </h1>
          <p style={{ marginBottom: "20px" }}>
            Something went wrong. Please refresh the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: "#f6ae1b",
              color: "#000",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// In-App Browser Detection and Handling
const InAppBrowserHandler = ({ children }) => {
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const inAppBrowsers = [
      "fbav",
      "fban",
      "fbios", // Facebook
      "instagram", // Instagram
      "twitter",
      "twitterandroid", // Twitter
      "line", // Line
      "whatsapp", // WhatsApp
      "telegram", // Telegram
      "snapchat", // Snapchat
      "tiktok", // TikTok
      "linkedin", // LinkedIn
      "pinterest", // Pinterest
      "messenger", // Messenger
      "micromessenger", // WeChat
      "qq", // QQ
      "baiduboxapp", // Baidu
      "ucbrowser", // UC Browser
      "samsungbrowser", // Samsung Browser
    ];

    const isInApp = inAppBrowsers.some((browser) =>
      userAgent.includes(browser)
    );
    setIsInAppBrowser(isInApp);

    // Handle potential issues with in-app browsers
    if (isInApp) {
      // Add a small delay to ensure proper loading
      const timer = setTimeout(() => {
        if (document.readyState !== "complete") {
          setShowFallback(true);
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (showFallback) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#000",
          color: "#fff",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <h1 style={{ color: "#f6ae1b", marginBottom: "20px" }}>
          The Short Film Show
        </h1>
        <p style={{ marginBottom: "20px" }}>
          For the best experience, please open this link in your browser.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => {
            const url = window.location.href;
            if (navigator.share) {
              navigator.share({ url });
            } else {
              navigator.clipboard.writeText(url);
              alert("Link copied to clipboard!");
            }
          }}
          style={{
            backgroundColor: "#f6ae1b",
            color: "#000",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginRight: "10px",
          }}
        >
          Share Link
        </button>
        <button
          onClick={() => window.location.reload()}
          style={{
            backgroundColor: "transparent",
            color: "#f6ae1b",
            border: "2px solid #f6ae1b",
            padding: "10px 22px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Try Again
        </button>
        </div>
       
      </div>
    );
  }

  return children;
};

function App() {
  return (
    <ErrorBoundary>
      <InAppBrowserHandler>
        <ThemeProvider>
          <Elements stripe={stripePromise}>
            <Router />
            <NotificationSetup />
          </Elements>
        </ThemeProvider>
      </InAppBrowserHandler>
    </ErrorBoundary>
  );
}

export default App;
