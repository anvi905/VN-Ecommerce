
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyA0ItXnA6Nk45uEgKqvuEAdmLo0Y4-3-zE",
  authDomain: "vn-ecommerce-be64c.firebaseapp.com",
  projectId: "vn-ecommerce-be64c",
  storageBucket: "vn-ecommerce-be64c.firebasestorage.app",
  messagingSenderId: "311550420123",
  appId: "1:311550420123:web:ffe03d6878c315a5ba523e",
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
