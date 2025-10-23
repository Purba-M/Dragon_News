// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHcJBfzNjJsT2Gzl1OqMnD7RImdB_91WY",
  authDomain: "dragon-name-project.firebaseapp.com",
  projectId: "dragon-name-project",
  storageBucket: "dragon-name-project.firebasestorage.app",
  messagingSenderId: "857107915505",
  appId: "1:857107915505:web:c106d2322a945f29567f50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;