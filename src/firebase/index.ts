'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// This file is the single source of truth for Firebase SDK instances.
// It ensures that Firebase is initialized only once (singleton pattern).

type FirebaseServices = {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

let firebaseServices: FirebaseServices | null = null;

// This is the core function to get the Firebase services.
// It initializes Firebase if it hasn't been already.
export function initializeFirebase(): FirebaseServices {
  if (firebaseServices) {
    return firebaseServices;
  }

  let app: FirebaseApp;
  if (getApps().length === 0) {
    // If no apps are initialized, initialize a new one.
    // In a Firebase App Hosting environment, initializeApp() can be called without args.
    try {
      app = initializeApp();
    } catch (e) {
      if (process.env.NODE_ENV === 'production') {
        console.warn('Automatic Firebase initialization failed. Falling back to explicit config.', e);
      }
      app = initializeApp(firebaseConfig);
    }
  } else {
    // If an app is already initialized, use it.
    app = getApp();
  }

  // Create the services object.
  firebaseServices = {
    firebaseApp: app,
    auth: getAuth(app),
    firestore: getFirestore(app),
  };

  return firebaseServices;
}

// Export the individual hooks and providers from other files.
export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
