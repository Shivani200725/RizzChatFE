// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD1CZ5juQ2jHioBMfuLFFQGSFQaE9EF7c4",
  authDomain: "auth-25-04-2007.firebaseapp.com",
  projectId: "auth-25-04-2007",
  storageBucket: "auth-25-04-2007.firebasestorage.app",
  messagingSenderId: "77198621486",
  appId: "1:77198621486:web:ee0cdd5db644586d3a58bf",
  measurementId: "G-N1NYYZSE7J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;