
import { initializeApp, getApps, cert, ServiceAccount } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";

import serviceAccountJson from "../../firebase-service-account.json";

const serviceAccount = serviceAccountJson as ServiceAccount;

const firebaseApp =
  getApps().length === 0
    ? initializeApp({
        credential: cert(serviceAccount),
      })
    : getApps()[0];

export const firebaseMessaging = getMessaging(firebaseApp);
