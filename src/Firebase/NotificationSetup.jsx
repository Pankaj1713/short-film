"use client";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setFcmToken } from "../Store/slices/authSlice";
// import { isInAppBrowser } from "../utils/isInAppBrowser";
// import { toast } from "sonner"; // or "react-hot-toast" if you use that
import { isInAppBrowser } from "../Utils/utils";
import { toast } from "react-toastify";

const NotificationSetup = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const setupFCM = async () => {
      try {
        // 🔍 Detect in-app browsers like Instagram, Facebook, etc.
        if (isInAppBrowser()) {
          toast.info(
            "Push notifications are not supported in the Instagram browser. Please open this site in Safari or Chrome.",
            { duration: 4000 }
          );
          return;
        }

        // 🧩 Check if Notification API is supported
        if (!("Notification" in window)) {
          toast.error("Your browser does not support notifications.", {
            duration: 4000,
          });
          return;
        }

        // 🔐 Ask permission
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          toast.warning("Notification permission denied.", { duration: 4000 });
          return;
        }

        // 🧠 Lazy-load Firebase messaging only when safe
        const { messaging, getToken, onMessage } = await import("./firebase");
        const { VAPID_KEY } = await import("./firebaseConfig");

        const token = await getToken(messaging, { vapidKey: VAPID_KEY });
        if (token) {
          dispatch(setFcmToken(token));
          toast.success("Notification setup complete!", { duration: 3000 });
        }

        // 📨 Handle foreground messages
        onMessage(messaging, (payload) => {
          toast(`${payload.notification.title}: ${payload.notification.body}`, {
            duration: 4000,
          });
        });
      } catch (err) {
        console.error("Error during FCM setup:", err);
        toast.error("Error initializing notifications.", { duration: 4000 });
      }
    };

    setupFCM();
  }, [dispatch]);

  return null;
};

export default NotificationSetup;
