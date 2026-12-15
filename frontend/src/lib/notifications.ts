
"use client";

import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";

export const generateFCMToken = async (): Promise<string | null> => {
  try {
    if (!("Notification" in window)) {
      console.error("Browser notifications are not supported.");
      return null;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.log("Notification permission denied.");
      return null;
    }

    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      console.error("Firebase Messaging is not supported.");
      return null;
    }

    const serviceWorkerRegistration =
      await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      );

    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
      serviceWorkerRegistration,
    });

    if (!token) {
      console.error("FCM token generation failed.");
      return null;
    }

    console.log("FCM Token generated successfully.");

    return token;
  } catch (error) {
    console.error("FCM Token Error:", error);
    return null;
  }
};
