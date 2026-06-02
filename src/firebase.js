import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAb0wOrkZNstVeQm552WSOs1k_8KuI_78s",
  authDomain: "diet-for-me01.firebaseapp.com",
  projectId: "diet-for-me01",
  storageBucket: "diet-for-me01.firebasestorage.app",
  messagingSenderId: "677591522782",
  appId: "1:677591522782:web:13de71e14177b7ffa8514f",
  measurementId: "G-6744BM72M8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);