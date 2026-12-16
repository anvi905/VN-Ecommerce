
import { firebaseMessaging } from "../config/firebase.js";

interface NotificationPayload {
  token: string;
  title: string;
  body: string;
  orderId: string;
}

export const sendNotification = async (
  payload: NotificationPayload
): Promise<string> => {
  const response = await firebaseMessaging.send({
    token: payload.token,
    notification: {
      title: payload.title,
      body: payload.body,
    },
    data: {
      orderId: payload.orderId,
    },
  });

  return response;
};
