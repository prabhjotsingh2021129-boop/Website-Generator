import admin from 'firebase-admin';
import { env } from '../../config/env.js';

let initialized = false;

function formatPrivateKey(raw: string): string {
  return raw.replace(/\\n/g, '\n');
}

export function getFirebaseApp() {
  if (!initialized) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: env.FIREBASE_PROJECT_ID,
        clientEmail: env.FIREBASE_CLIENT_EMAIL,
        privateKey: formatPrivateKey(env.FIREBASE_PRIVATE_KEY),
      }),
    });
    initialized = true;
  }
  return admin.app();
}

export function getFirebaseAuth() {
  getFirebaseApp();
  return admin.auth();
}

