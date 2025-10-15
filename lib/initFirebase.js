import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"
import { getFirestore} from 'firebase/firestore'
import firebase from 'firebase/compat/app'

const firebaseConfig = {
  apiKey: "AIzaSyCmj2Ne5x7_TDF2og8LTGm3LdlKSVMB5gc",
  authDomain: "kedanapp-d079d.firebaseapp.com",
  projectId: "kedanapp-d079d",
  storageBucket: "kedanapp-d079d.appspot.com",
  messagingSenderId: "65243113045",
  appId: "1:65243113045:web:dcc559e0dec081bf5716dc",
  measurementId: "G-0LSQ916ZEV"
};

export const app = firebase.initializeApp(firebaseConfig);

export const storage = getStorage(app);

export const firestore = getFirestore(app);
