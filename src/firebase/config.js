import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCYD9jp2d3lucrR5zZUbf5sdTECwT0I8ws",
  authDomain: "tienda-lito-store.firebaseapp.com",
  projectId: "tienda-lito-store",
  storageBucket: "tienda-lito-store.firebasestorage.app",
  messagingSenderId: "850158064828",
  appId: "1:850158064828:web:f10967f05fe2d93e33acb9",
  measurementId: "G-WWMPWSSN5C"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);