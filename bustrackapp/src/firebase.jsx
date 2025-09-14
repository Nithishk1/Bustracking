// src/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDtXDqyAjfgU7Udv5GVRZ04sYoaBqfH4rU",
  authDomain: "bus-tracking-a3745.firebaseapp.com",
  databaseURL: "https://bus-tracking-a3745-default-rtdb.firebaseio.com",
  projectId: "bus-tracking-a3745",
  storageBucket: "bus-tracking-a3745.appspot.com",
  messagingSenderId: "1037419663422",
  appId: "1:1037419663422:web:83f1d9caec20625c96c16f",
  measurementId: "G-T5QGP0C4F4",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const firestore = getFirestore(app);   // Firestore
export const db = getDatabase(app);    
