import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDEodEh7IyLOFbJijxMhXpY_smXu_3FLIM",
  authDomain: "novelverse-d009b.firebaseapp.com",
  projectId: "novelverse-d009b",
  storageBucket: "novelverse-d009b.firebasestorage.app",
  messagingSenderId: "648727283213",
  appId: "1:648727283213:web:9264441def7cc930ceb744",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;
