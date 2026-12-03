import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBngqgLTpQSzcyfvzqjgugOyEpmCBVt588",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "noeulenterprise.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "noeulenterprise",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "noeulenterprise.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "739674179224",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:739674179224:web:6e4026dce52ae451c3f2ed",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-WEX1WY4QBH",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export interface ContactSubmission {
  name: string;
  companyName?: string;
  email: string;
  phone?: string;
  country?: string;
  projectType: string;
  productRequirements?: string;
  estimatedQuantity?: string;
  description: string;
}

/**
 * Save contact or B2B partnership inquiry to Firebase Firestore using REST API
 */
export async function saveContactSubmission(data: ContactSubmission) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "noeulenterprise";
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBngqgLTpQSzcyfvzqjgugOyEpmCBVt588";
  const collectionName = process.env.NEXT_PUBLIC_FIREBASE_COLLECTION || "noeul connect";

  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${encodeURIComponent(collectionName)}?key=${apiKey}`;

  const payload = {
    fields: {
      name: { stringValue: data.name },
      companyName: { stringValue: data.companyName || "" },
      email: { stringValue: data.email },
      phone: { stringValue: data.phone || "" },
      country: { stringValue: data.country || "" },
      projectType: { stringValue: data.projectType },
      productRequirements: { stringValue: data.productRequirements || "" },
      estimatedQuantity: { stringValue: data.estimatedQuantity || "" },
      description: { stringValue: data.description },
      source: { stringValue: "website_b2b_inquiry_form" },
      createdAt: { timestampValue: new Date().toISOString() },
    },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json();

    if (res.ok) {
      const docName = result.name ? result.name.split("/").pop() : "success";
      return { success: true, id: docName };
    }

    if (res.status === 404 || (result.error && (result.error.status === "NOT_FOUND" || result.error.code === 404))) {
      return {
        success: false,
        error: "Firestore database is not created yet in Firebase Console.",
        isDatabaseNotFound: true,
      };
    }

    if (res.status === 403 || (result.error && result.error.status === "PERMISSION_DENIED")) {
      return {
        success: false,
        error: "Firestore PERMISSION_DENIED: Security rules in Firebase Console are locking write access to 'noeul connect' collection.",
        isPermissionDenied: true,
      };
    }

    return {
      success: false,
      error: result.error?.message || "Failed to save submission to Firestore.",
    };
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Error connecting to Firebase REST API";
    console.error("Error in Firestore REST save:", error);
    return { success: false, error: errMessage };
  }
}

export { app, db, auth, analytics, firebaseConfig };
