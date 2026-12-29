import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";
import { getFunctions } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-functions.js";

const firebaseConfig = {
  apiKey: "AIzaSyCQrE0vmVTp9tEQlyqSke6yrljn4G9PgmQ",
  authDomain: "naira-group.firebaseapp.com",
  projectId: "naira-group",
  storageBucket: "naira-group.firebasestorage.app",
  messagingSenderId: "275844155997",
  appId: "1:275844155997:web:48d5e4d036a8d977945bb4",
  measurementId: "G-1PRW70GF5T"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);