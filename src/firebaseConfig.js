import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCbhJTTkIKeCU-tAR3bUgQPJ2kvM4fQ6BY",
  authDomain: "imageupload-7711e.firebaseapp.com",
  projectId: "imageupload-7711e",
  storageBucket: "imageupload-7711e.firebasestorage.app",
  messagingSenderId: "350536266472",
  appId: "1:350536266472:web:cbd89f47074e817fe44f5d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and set persistence to 'local'
const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence)
  .then(() => {
    console.log("Persistence set to local");
  })
  .catch((error) => {
    console.error("Error setting persistence:", error);
  });

// Initialize Firestore
const db = getFirestore(app);

// Initialize Firebase Storage
const storage = getStorage(app);

// Export Firebase instances for use in other parts of the app
export { auth, db, storage };