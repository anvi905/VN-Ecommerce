
"use client";

import { getToken, onMessage } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";

export const generateFCMToken = async (): Promise<string | null> => {
  try {
    if (!("Notification" in window)) {
      console.error("Browser notifications are not supported.");
      return null;
    }

    const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

    if (!vapidKey) {
      console.error("Firebase VAPID key is missing.");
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
        "/firebase-messaging-sw.js",
        {
          scope: "/",
        }
      );

    await navigator.serviceWorker.ready;

    const token = await getToken(messaging, {
      vapidKey,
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

export const listenForForegroundMessages = async (): Promise<void> => {
  try {
    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      console.error("Firebase Messaging is not supported.");
      return;
    }

    onMessage(messaging, async (payload) => {
      const title = payload.notification?.title || "VN Ecommerce";

      const body =
        payload.notification?.body || "You have a new notification.";

      // Send notification to NotificationBell
      window.dispatchEvent(
        new CustomEvent("new-fcm-notification", {
          detail: {
            id: payload.messageId || crypto.randomUUID(),
            title,
            body,
            orderId: payload.data?.orderId || "",
            createdAt: new Date().toLocaleString(),
          },
        })
      );

      // Show browser notification
      const registration = await navigator.serviceWorker.ready;

      if (Notification.permission === "granted") {
        await registration.showNotification(title, {
          body,
          icon: "/favicon.ico",
          data: payload.data || {},
        });
      }

      console.log("Foreground notification received:", payload);
    });
  } catch (error) {
    console.error("Foreground notification error:", error);
  }
};
