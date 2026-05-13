// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdCpebuBO_6yrXMAwFJVv7Tk-CIlsyj5U",
  authDomain: "ecart-c66e0.firebaseapp.com",
  projectId: "ecart-c66e0",
  storageBucket: "ecart-c66e0.firebasestorage.app",
  messagingSenderId: "695438643490",
  appId: "1:695438643490:web:4c2625bebbc0f49a9cd57b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const _Auth=getAuth(app)
export const _DB=getFirestore(app)