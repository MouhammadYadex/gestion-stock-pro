import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ⚠️ IMPORTANT : NE PAS COMMITER CE FICHIER AVEC VOS VRAIES CLÉS !
// Copiez ce fichier et renommez-le en firebase.js
// Puis remplacez les valeurs ci-dessous par vos vraies clés Firebase

const firebaseConfig = {
  apiKey: "VOTRE_API_KEY_ICI",
  authDomain: "VOTRE_PROJECT_ID.firebaseapp.com",
  projectId: "VOTRE_PROJECT_ID",
  storageBucket: "VOTRE_PROJECT_ID.appspot.com",
  messagingSenderId: "VOTRE_MESSAGING_SENDER_ID",
  appId: "VOTRE_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
