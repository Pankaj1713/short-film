// NotificationSetup.jsx
import React, { useEffect } from "react";
import { messaging, getToken, onMessage } from "./firebase";

const VAPID_KEY = "YOUR_PUBLIC_VAPID_KEY"; // From Firebase Console

const NotificationSetup = () => {
  useEffect(() => {
    const requestPermission = async () => {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        const token = await getToken(messaging, { vapidKey: VAPID_KEY });
        console.log("FCM Token:", token);
        // You can send this token to your backend to send notifications
      } else {
        console.warn("Permission not granted for notifications");
      }
    };

    requestPermission();

    // Handle foreground messages
    onMessage(messaging, (payload) => {
      console.log("Message received in foreground:", payload);
      alert(payload.notification.title + ": " + payload.notification.body);
    });
  }, []);

  return null;
};

export default NotificationSetup;
