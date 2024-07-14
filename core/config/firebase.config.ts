// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries



// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAHSeUPojtjhIVr-E6KRDhBMpbZZsy9rmI",
    authDomain: "trio-snd-plus.firebaseapp.com",
    projectId: "trio-snd-plus",
    storageBucket: "trio-snd-plus.appspot.com",
    messagingSenderId: "29178031889",
    appId: "1:29178031889:web:362b6bbe0cf2c6232626b0",
    measurementId: "G-TCDZ7W38VH"
};


// Initialize Firebase
export const FIREBASE_APP = initializeApp(firebaseConfig);
// const analytics = getAnalytics(FIREBASE_APP);