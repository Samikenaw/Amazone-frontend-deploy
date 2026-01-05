// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAx478qiJW549Xq3OsFMEBShIggPNK2XPo",
  authDomain: "clone-a9aad.firebaseapp.com",
  projectId: "clone-a9aad",
  storageBucket: "clone-a9aad.firebasestorage.app",
  messagingSenderId: "278811850722",
  appId: "1:278811850722:web:4ca5690df894edb14eabbb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// (optional but good practice)
export default app;
