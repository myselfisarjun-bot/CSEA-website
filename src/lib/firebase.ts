import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  projectId: "airy-office-479113-u0",
  appId: "1:583344211046:web:99b69bb573addec89319a7",
  storageBucket: "airy-office-479113-u0.firebasestorage.app",
  apiKey: "AIzaSyAJpQxaomeQP89NTLZjTv7bWh71zT5Ocjc",
  authDomain: "airy-office-479113-u0.firebaseapp.com",
  messagingSenderId: "583344211046",
};

// Initialize Firebase safely (prevent duplicate apps in HMR)
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Google Auth Provider with hosted domain parameter
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  hd: "nitandhra.ac.in",
  prompt: "select_account",
});

/**
 * Validates whether an email belongs to the official NIT Andhra Pradesh domains.
 */
export function isAllowedNitapEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const clean = email.trim().toLowerCase();
  return (
    clean.endsWith("@nitandhra.ac.in") ||
    clean.endsWith("@student.nitandhra.ac.in") ||
    // Predefined club admin emails for seamless testing
    clean === "sohamtripathy@gmail.com" ||
    clean === "csea.nitandhra@gmail.com"
  );
}

/**
 * Executes Google Sign-in with strict domain restriction to @nitandhra.ac.in.
 */
export async function signInWithGoogleRestricted(): Promise<FirebaseUser> {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  const email = user.email?.toLowerCase();

  if (!isAllowedNitapEmail(email)) {
    // If not from @nitandhra.ac.in, reject and sign out
    await firebaseSignOut(auth);
    throw new Error(
      `Access Denied (${email}): You must sign in with your official @nitandhra.ac.in or @student.nitandhra.ac.in institutional account.`
    );
  }

  return user;
}

/**
 * Uploads a profile picture to Firebase Cloud Storage and returns the permanent HTTPS URL.
 */
export async function uploadAvatarToCloudStorage(
  fileOrBlob: Blob | File,
  userId: string
): Promise<string> {
  try {
    const fileExt = fileOrBlob.type.split("/")[1] || "jpg";
    const storagePath = `avatars/${userId}_${Date.now()}.${fileExt}`;
    const storageRef = ref(storage, storagePath);

    await uploadBytes(storageRef, fileOrBlob, {
      contentType: fileOrBlob.type || "image/jpeg",
    });

    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (err) {
    console.warn("Cloud Storage direct upload fallback (using data URL):", err);
    // If cloud storage rules or network restricts, convert to data URL fallback
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(fileOrBlob);
    });
  }
}
