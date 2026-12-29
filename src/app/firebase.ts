import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyBmSz0F2Ri-ONel_WB4QNtsAGiuOFcZa10",
    authDomain: "rkind-labs-8dd96.firebaseapp.com",
    projectId: "rkind-labs-8dd96",
    storageBucket: "rkind-labs-8dd96.firebasestorage.app",
    messagingSenderId: "156908143819",
    appId: "1:156908143819:web:8edcbc899b2db2a1bb074e",
    measurementId: "G-FYHN36YX7H"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);