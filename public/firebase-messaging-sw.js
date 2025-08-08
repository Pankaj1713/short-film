// public/firebase-messaging-sw.js

importScripts(
  "https://www.gstatic.com/firebasejs/10.5.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.5.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyCXvVbCWlrH57LCWy-VgDEGqdJLcFMmleo",
  authDomain: "theshortfilmshow-8877c.firebaseapp.com",
  projectId: "theshortfilmshow-8877c",
  storageBucket: "theshortfilmshow-8877c.firebasestorage.app",
  messagingSenderId: "261482698768",
  appId: "1:261482698768:web:01a685fa602e47d3161295",
  measurementId: "G-DJ2JHDN9XK",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
