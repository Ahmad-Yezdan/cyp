// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBiZ0dbc-d9OQWFlNf7Rpe_GZZmy58CRQg",
  authDomain: "cropyield-prediction-63dbc.firebaseapp.com",
  projectId: "cropyield-prediction-63dbc",
  storageBucket: "cropyield-prediction-63dbc.appspot.com",
  messagingSenderId: "313637744631",
  appId: "1:313637744631:web:c4adf43e3fd9cf85e288f2",
  measurementId: "G-QYZ875EVS6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app);
const firestore=getFirestore(app);
const storage=getStorage(app);


export{analytics,auth,firestore,storage}