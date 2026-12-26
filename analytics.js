// Google Analytics for Firebase (web). These config values are public by design; they only identify the Firebase project.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyA4MLRRsxdtkRQnQoKi9N565le2sud-Rfo",
  authDomain: "linadagames0.firebaseapp.com",
  projectId: "linadagames0",
  storageBucket: "linadagames0.firebasestorage.app",
  messagingSenderId: "240361264856",
  appId: "1:240361264856:web:9ddddf08c618828b67e9ad",
  measurementId: "G-CKK6SG34H4"
};

const app = initializeApp(firebaseConfig);
isSupported().then((ok) => { if (ok) getAnalytics(app); }).catch(() => {});
