// src/firebase-config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyCzifaFVFarFCD0g9KNGuvb_dI8_4jZW0Q",
  authDomain: "carboncount-84329.firebaseapp.com",
  projectId: "carboncount-84329",
  storageBucket: "carboncount-84329.firebasestorage.app",
  messagingSenderId: "607479542453",
  appId: "1:607479542453:web:74de28342cc4580886c4fc",
  measurementId: "G-V87HT78N6P"
};

const app = initializeApp(firebaseConfig);

// Ekspor auth & db
export const auth = getAuth(app);
export const db = getFirestore(app);
