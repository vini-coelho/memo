import { initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
} from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBer9tF3RZZ6m1KZhuz9OWkTF3HiyiKIJc",
  authDomain: "memo-a0763.firebaseapp.com",
  projectId: "memo-a0763",
  storageBucket: "memo-a0763.firebasestorage.app",
  messagingSenderId: "791502624592",
  appId: "1:791502624592:web:df542c726c77d804617e55",
  measurementId: "G-5LWLN3YYPM",
};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

setPersistence(auth, browserLocalPersistence);

export { app, auth, database, provider };
