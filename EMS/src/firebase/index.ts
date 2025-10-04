'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
// Removing Auth and Firestore related imports as we are using mock data.
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore'

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }

    return getSdks(firebaseApp);
  }

  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  // Returning mock objects for auth and firestore
  return {
    firebaseApp,
    auth: {} as any, // Mock auth
    firestore: {} as any // Mock firestore
  };
}

export * from './provider';
export * from './client-provider';
// Removing exports that are no longer needed
// export * from './firestore/use-collection';
// export * from './firestore/use-doc';
// export * from './non-blocking-updates';
// export * from './non-blocking-login';
// export * from './errors';
// export * from './error-emitter';
