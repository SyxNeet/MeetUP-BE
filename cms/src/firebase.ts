// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAH7BI5gvB17jni-NxcN2XD9sAgHe3uCc8",
    authDomain: "meetuptravel-57297.firebaseapp.com",
    projectId: "meetuptravel-57297",
    storageBucket: "meetuptravel-57297.appspot.com",
    messagingSenderId: "910151676691",
    appId: "1:910151676691:web:f4861bf8f7b8e897c0e0e6",
    measurementId: "G-BDL654B913"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const googleProvider = new GoogleAuthProvider();
export const auth = getAuth(app);
const analytics = getAnalytics(app);

export { analytics, googleProvider };
