import { getMessaging } from "firebase-admin/messaging";

interface NotificationPayload {
  token: string;
  title: string;
  body: string;
  orderId: string;
}

export const sendNotification = async (
  payload: NotificationPayload
): Promise<string> => {
  return getMessaging().send({
    token: payload.token,
    notification: {
      title: payload.title,
      body: payload.body,
    },
    data: {
      orderId: payload.orderId,
    },
  });
};