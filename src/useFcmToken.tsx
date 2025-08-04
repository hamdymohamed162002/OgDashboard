import { useEffect, useState } from 'react'
import { getMessaging, getToken } from 'firebase/messaging'
import firebaseApp from './firebaseConfig'

const useFcmToken = () => {
  const [token, setToken] = useState('')
  const [notificationPermissionStatus, setNotificationPermissionStatus] = useState('')

  useEffect(() => {
    const retrieveToken = async () => {
      try {
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
          const messaging = getMessaging(firebaseApp)

          // Register the service worker
          const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js')

          // Retrieve the notification permission status
          const permission = await Notification.requestPermission()
          setNotificationPermissionStatus(permission)

          // Check if permission is granted before retrieving the token
          if (permission === 'granted') {
            const currentToken = await getToken(messaging, {
              vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
              serviceWorkerRegistration: registration // Pass the registration
            })

            if (currentToken) {
              setToken(currentToken)
            } else {
              console.error('No registration token available. Request permission to generate one.')
            }
          } else {
            console.error('Notification permission denied.')
          }
        }
      } catch (error:any) {
        console.error('An error occurred while retrieving token:', error)
        // Specific error handling based on error type
        if (error.code === 'messaging/token-subscribe-failed') {
          console.error('Token subscription failed:', error.message)
        } else {
          console.error('Unexpected error:', error)
        }
      }
    }

    // retrieveToken()
  }, []) // Empty dependency array ensures this effect runs once

  return { fcmToken: token, notificationPermissionStatus }
}

export default useFcmToken
