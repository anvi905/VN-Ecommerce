
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyDCB6OLMbSA7fCPLzlUB2Ttj11p1EYlDSs",
  authDomain: "vn-ecommerce-ebb68.firebaseapp.com",
  projectId: "vn-ecommerce-ebb68",
  storageBucket: "vn-ecommerce-ebb68.firebasestorage.app",
  messagingSenderId: "712858498309",
  appId: "1:712858498309:web:41522d281116fbe090f36ce",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle =
    payload.notification?.title || "VN Ecommerce";

  const notificationOptions = {
    body: payload.notification?.body || "You have a new notification.",
    icon: "/favicon.ico",
    data: payload.data || {},
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("/admin/orders")
  );
});
