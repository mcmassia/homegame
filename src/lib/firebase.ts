import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';

// Firebase configuration - replace with your own config
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-api-key',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:000000000000:web:0000000000000000000000',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: 'select_account'
});

// Firestore
export const db = getFirestore(app);

// Cloud Messaging (optional - only if supported)
let messaging: ReturnType<typeof getMessaging> | null = null;

export const initMessaging = async () => {
    try {
        const supported = await isSupported();
        if (supported) {
            messaging = getMessaging(app);
            return messaging;
        }
    } catch (error) {
        console.log('Firebase Messaging not supported in this browser');
    }
    return null;
};

export { messaging };

/*
Firestore Structure:

/homes/{homeId}
  - name: string
  - code: string (6 character unique code)
  - adminId: string
  - createdAt: timestamp
  
  /members/{memberId}
    - odId: string (reference to user)
    - name: string
    - emoji: string
    - color: string
    - isAdmin: boolean
    - joinedAt: timestamp
  
  /tasks/{taskId}
    - name: string
    - icon: string
    - points: number
    - color: string
    - category: string
    - isCustom: boolean
    - createdBy: string (optional)
    - isActive: boolean
  
  /logs/{logId}
    - taskId: string
    - taskName: string
    - taskIcon: string
    - userId: string
    - userName: string
    - userEmoji: string
    - points: number
    - completedAt: timestamp
  
  /campaigns/{year}
    - year: number
    - weeklyWinners: array
    - monthlyWinners: array
    - yearlyWinner: object (optional)

/users/{userId}
  - email: string
  - displayName: string
  - photoURL: string (optional)
  - createdAt: timestamp
  - homeId: string (optional - current home)
*/
