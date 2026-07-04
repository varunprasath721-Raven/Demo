// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqnOsPaOA-6eNR1z1GFjzfZ3lhb_jTInM",
  authDomain: "datas-ad36b.firebaseapp.com",
  projectId: "datas-ad36b",
  storageBucket: "datas-ad36b.firebasestorage.app",
  messagingSenderId: "426400144832",
  appId: "1:426400144832:web:5d99e1befa6a3cbae1fc25"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const db=getFirestore(app)