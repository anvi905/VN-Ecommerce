
import { applicationDefault, getApps, initializeApp } from "firebase-admin/app";

const firebaseAdmin =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: applicationDefault(),
      });

export default firebaseAdmin;
