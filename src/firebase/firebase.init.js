// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvXrA5RRtN6gCg_PoBqJ0AJLnjr2JKu8k",
  authDomain: "first-firebase-project-b4c48.firebaseapp.com",
  projectId: "first-firebase-project-b4c48",
  storageBucket: "first-firebase-project-b4c48.firebasestorage.app",
  messagingSenderId: "37924789112",
  appId: "1:37924789112:web:c1092d3d2b2c2f49c2468d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
