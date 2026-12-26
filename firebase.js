
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzkIcGXCrFnmaPL2U4KzBorPncDcqice8",
  authDomain: "felm-e-learning-cd3c3.firebaseapp.com",
  projectId: "felm-e-learning-cd3c3",
  storageBucket: "felm-e-learning-cd3c3.firebasestorage.app",
  messagingSenderId: "844476591069",
  appId: "1:844476591069:web:ac797918189059e2cf2434"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

export default app;
