// NotificationSetup.jsx
import React, { useEffect } from "react";
import { messaging, getToken, onMessage } from "./firebase";
import { VAPID_KEY } from "./firebaseConfig";
import { useDispatch } from "react-redux";
import { setFcmToken } from "../Store/slices/authSlice";

const NotificationSetup = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const requestPermission = async () => {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        const token = await getToken(messaging, { vapidKey: VAPID_KEY });
        dispatch(setFcmToken(token));
      } else {
        console.warn("Permission not granted for notifications");
      }
    };

    requestPermission();

    onMessage(messaging, (payload) => {
      alert(payload.notification.title + ": " + payload.notification.body);
    });
  }, []);

  return null;
};

export default NotificationSetup;
