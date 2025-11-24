import {
  ThemeProvider,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import React, { useEffect, useState } from "react";
import Router from "./router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import NotificationSetup from "./Firebase/NotificationSetup";
import Button from "./Components/common/button";
import OnlineStatusWrapper from "./Components/common/OnlineStatusWrapper/OnlineStatusWrapper";
import { HelmetProvider } from "react-helmet-async";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// ---------------------------
// Error Boundary Component
// ---------------------------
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
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-black text-white font-sans">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            The Short Film Show
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-md mb-6">
            Something went wrong. Please refresh the page or try again later.
          </p>
          <Button
            variant="primary"
            onClick={() => window.location.reload()}
            className="px-8 py-3"
          >
            Refresh Page
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

// ---------------------------
// Beta Testing Popup Component
// ---------------------------
const BetaTestingPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Always show the popup after a short delay
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      handler={handleClose}
      size="sm"
      className="bg-white rounded-xl shadow-lg"
    >
      <DialogHeader className="text-lg sm:text-xl font-semibold text-gray-900 border-none">
        We’re currently in Beta!
      </DialogHeader>

      {/* Removed the 'divider' prop to eliminate the bottom border */}
      <DialogBody className="text-gray-700 text-sm sm:text-base border-none">
        You’re using a preview version of our website. Some features may still
        be under development — your feedback helps us improve!
      </DialogBody>

      <DialogFooter className="border-none">
        <Button
          variant="primary"
          onClick={handleClose}
          className="w-full sm:w-auto"
          type="button"
        >
          Got It
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

// ---------------------------
// App Component
// ---------------------------
function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <Elements stripe={stripePromise}>
            <OnlineStatusWrapper>
              <Router />
              <NotificationSetup />
              <BetaTestingPopup />
            </OnlineStatusWrapper>
          </Elements>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;

// import { ThemeProvider } from "@material-tailwind/react";
// import React, { useEffect, useState } from "react";
// import Router from "./router";
// import { loadStripe } from "@stripe/stripe-js";
// import { Elements } from "@stripe/react-stripe-js";
// import NotificationSetup from "./Firebase/NotificationSetup";
// import Button from "./Components/common/button";
// // import SimpleMetaTags from "./Components/common/SimpleMetaTags";

// const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// // Error Boundary Component
// class ErrorBoundary extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = { hasError: false, error: null };
//   }

//   static getDerivedStateFromError(error) {
//     return { hasError: true, error };
//   }

//   componentDidCatch(error, errorInfo) {
//     console.error("App Error:", error, errorInfo);
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-black text-white font-sans">
//           <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
//             The Short Film Show
//           </h1>

//           <p className="text-base sm:text-lg text-gray-300 max-w-md mb-6">
//             Something went wrong. Please refresh the page or try again later.
//           </p>

//           <Button
//             variant="primary"
//             onClick={() => window.location.reload()}
//             className="px-8 py-3"
//           >
//             Refresh Page
//           </Button>
//         </div>
//       );
//     }

//     return this.props.children;
//   }
// }

// function App() {
//   return (
//     <ErrorBoundary>
//       {/* <InAppBrowserHandler> */}
//       <ThemeProvider>
//         <Elements stripe={stripePromise}>
//           <Router />
//           <NotificationSetup />
//         </Elements>
//       </ThemeProvider>
//       {/* </InAppBrowserHandler> */}
//     </ErrorBoundary>
//   );
// }

// export default App;
