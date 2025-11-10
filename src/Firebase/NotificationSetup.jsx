import React, { useEffect } from "react";
import { messaging, getToken, onMessage } from "./firebase";
import { VAPID_KEY } from "./firebaseConfig";
import { useDispatch } from "react-redux";
import { setFcmToken } from "../Store/slices/authSlice";

const NotificationSetup = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const isInAppBrowser = () => {
      const ua = navigator.userAgent || navigator.vendor || window.opera;
      return /Instagram|FBAN|FBAV|Line|Messenger/i.test(ua);
    };

    if (isInAppBrowser()) {
      console.log(
        "Running inside Instagram or in-app browser — skipping FCM setup."
      );
      return;
    }

    const requestPermission = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          const token = await getToken(messaging, { vapidKey: VAPID_KEY });
          if (token) {
            dispatch(setFcmToken(token));
          }
        } else {
          console.warn("Permission not granted for notifications");
        }
      } catch (err) {
        console.error("Error during FCM setup:", err);
      }
    };

    requestPermission();

    onMessage(messaging, (payload) => {
      alert(payload.notification.title + ": " + payload.notification.body);
    });
  }, [dispatch]);

  return null;
};

export default NotificationSetup;

// import React, { useEffect } from "react";
// import { messaging, getToken, onMessage } from "./firebase";
// import { VAPID_KEY } from "./firebaseConfig";
// import { useDispatch } from "react-redux";
// import { setFcmToken } from "../Store/slices/authSlice";

// const NotificationSetup = () => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     // Detect Instagram on iOS (in-app browser)
//     const isIOSInstagram =
//       /instagram/i.test(navigator.userAgent) &&
//       /iPhone|iPad|iPod/i.test(navigator.userAgent);

//     // Detect if Notification API is available
//     const isNotificationSupported = "Notification" in window;

//     if (isIOSInstagram || !isNotificationSupported) {
//       console.warn("Notifications are disabled in this browser environment.");
//       return; // ⛔ Skip the rest to prevent crash
//     }

//     const requestPermission = async () => {
//       try {
//         const permission = await Notification.requestPermission();
//         if (permission === "granted") {
//           const token = await getToken(messaging, { vapidKey: VAPID_KEY });
//           dispatch(setFcmToken(token));
//         } else {
//           console.warn("Permission not granted for notifications");
//         }
//       } catch (err) {
//         console.error("Notification setup error:", err);
//       }
//     };

//     requestPermission();

//     onMessage(messaging, (payload) => {
//       alert(payload.notification.title + ": " + payload.notification.body);
//     });
//   }, [dispatch]);

//   return null;
// };

// export default NotificationSetup;
