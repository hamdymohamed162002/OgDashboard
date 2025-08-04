// Import Firebase scripts
importScripts('https://www.gstatic.com/firebasejs/8.8.0/firebase-app.js')
importScripts('https://www.gstatic.com/firebasejs/8.8.0/firebase-messaging.js')

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyAPM2ANq1bDzVktE_DWvdbFIeGK-jeRvEQ',
  authDomain: 'enaya-live-env.firebaseapp.com',
  projectId: 'enaya-live-env',
  storageBucket: 'enaya-live-env.firebasestorage.app',
  messagingSenderId: '660948192791',
  appId: '1:660948192791:web:e9df3a1fdc6dc94850d652',
  measurementId: 'G-EK76NV7YC6'
}

// Initialize Firebase
firebase.initializeApp(firebaseConfig)

// Retrieve Firebase Messaging object
const messaging = firebase.messaging()

// Handle background messages
messaging.onBackgroundMessage(payload => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload)
  const notificationTitle = payload.notification.title
  const notificationOptions = {
    body: payload.notification.body,
    icon: './logo.png'
  }

  self.registration.showNotification(notificationTitle, notificationOptions)
})
