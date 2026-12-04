import {initializeApp} from 'firebase/app';
import {getAuth} from'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAhX043D4i0iKrhQvXleHBBeSNAqmewgL4",
  authDomain: "fir-1b188.firebaseapp.com",
  projectId: "fir-1b188",
  storageBucket: "fir-1b188.firebasestorage.app",
  messagingSenderId: "390798793495",
  appId: "1:390798793495:web:a031a08fb44b5721c0f552",
  measurementId: "G-5PPYQZL1EX"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app);