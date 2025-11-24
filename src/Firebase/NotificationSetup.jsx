"use client";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setFcmToken } from "../Store/slices/authSlice";

const NotificationSetup = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const setupFCM = async () => {
      try {
        const isInAppBrowser = () => {
          if (typeof window === "undefined") return false;
          const ua = navigator.userAgent || navigator.vendor || window.opera;
          return /Instagram|FBAN|FBAV|Messenger|Line|Snapchat|TikTok/i.test(ua);
        };
        if (isInAppBrowser()) {
          console.log(
            "Push notifications are not supported in the Instagram browser. Please open this site in Safari or Chrome."
          );
          return;
        }

        // 🧩 Check if Notification API is supported
        if (!("Notification" in window)) {
          console.warn("This browser does not support notifications.");
          return;
        }

        // 🔐 Ask permission
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          console.warn("Notification permission not granted by user.");
          return;
        }

        // 🧠 Lazy-load Firebase only when safe
        const { messaging, getToken, onMessage } = await import("./firebase");
        const { VAPID_KEY } = await import("./firebaseConfig");

        const token = await getToken(messaging, { vapidKey: VAPID_KEY });
        if (token) {
          dispatch(setFcmToken(token));
          // console.log("FCM Token set successfully:", token);
        }

        // 📨 Handle foreground messages
        onMessage(messaging, (payload) => {
          console.log(
            "New notification:",
            payload.notification.title,
            payload.notification.body
          );
        });
      } catch (err) {
        console.error("Error during FCM setup:", err);
      }
    };

    setupFCM();
  }, [dispatch]);

  return null;
};

export default NotificationSetup;
