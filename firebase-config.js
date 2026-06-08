/* -------------------------------------------------------------
 * FIREBASE CLIENT WEB CONFIGURATION BINDINGS
 * ------------------------------------------------------------- */

// Optional override configurations, cached in LocalStorage for persistence across loads
const savedConfig = localStorage.getItem('MATRIX_FIREBASE_CONFIG');
const customConfig = savedConfig ? JSON.parse(savedConfig) : null;

// Default Placeholder Config. Handled gracefully by the system.
const firebaseConfig = customConfig || {
    apiKey: "AIzaSyBtv10AgiJyxHXJdcry6twFMn2ayLDmvqU",
    authDomain: "device-streaming-d681f8a0.firebaseapp.com",
    projectId: "device-streaming-d681f8a0",
    storageBucket: "device-streaming-d681f8a0.firebasestorage.app",
    messagingSenderId: "54712903440",
    appId: "1:54712903440:web:332af1330ce6134b3c6795"
};

// Expose configs globally
window.MATRIX_FIREBASE_CONFIG = firebaseConfig;

console.log("Firebase configuration bindings loaded.");
