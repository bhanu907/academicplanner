// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPBG8vGIOe6qt4Z6tP4zJEqJbGtX4zcAc",
  authDomain: "smartacademicplanner-7de5f.firebaseapp.com",
  projectId: "smartacademicplanner-7de5f",
  storageBucket: "smartacademicplanner-7de5f.appspot.com", // fixed typo: firebasestorage.app → appspot.com
  messagingSenderId: "256407843175",
  appId: "1:256407843175:web:bfa8e64d7b27600f89bfc2",
  measurementId: "G-QJKPKFB1SZ",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
const auth = getAuth(app);

// Initialize Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Export auth and provider to use in your React components
export { auth, googleProvider };
