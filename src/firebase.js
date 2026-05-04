import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBV0-Gl5GorFIiwzBuqr7rqUfSHuw2MOIc",
  authDomain: "guestbook-9b46b.firebaseapp.com",
  projectId: "guestbook-9b46b",
  storageBucket: "guestbook-9b46b.firebasestorage.app",
  messagingSenderId: "1041845782257",
  appId: "1:1041845782257:web:76ce7aa8df6d02a92a4b50",
  measurementId: "G-E67F1SSZTE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
