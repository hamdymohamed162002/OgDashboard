'use client'
// Third-party Imports
import './globals.css'
import '@assets/iconify-icons/generated-icons.css'
import 'react-perfect-scrollbar/dist/css/styles.css'
import Provider from './Providers'

// Type Imports
import type { ChildrenType } from '@core/types'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import themeConfig from '@/configs/themeConfig'
// Style Imports
// Generated Icon CSS Imports
import firebaseApp from '@/firebaseConfig'
import { getMessaging, onMessage } from 'firebase/messaging'
import { useEffect } from 'react'
import useFcmToken from '@/useFcmToken'
const metadata = {
  title: 'OGDashboard - Admin Panel',
  description: 'OGDashboard Admin Panel'
}
export const dynamic = 'force-dynamic'

const RootLayout = ({ children }: ChildrenType) => {
  // Vars
  const direction = 'ltr'
  if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
    // Your code that uses navigator
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/firebase-messaging-sw.js')
          .then(registration => {
            console.log('Service Worker registered with scope:', registration.scope)
          })
          .catch(err => {
            console.log('Service Worker registration failed:', err)
          })
      })
    }
  }

  const { fcmToken, notificationPermissionStatus } = useFcmToken()

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      const messaging = getMessaging(firebaseApp)

      const unsubscribe = onMessage(messaging, payload => {
        console.log('Foreground push notification received:', payload)
        // Handle the received push notification while the app is in the foreground
        // You can display a notification or update the UI based on the payload
      })
      return () => {
        unsubscribe() // Unsubscribe from the onMessage event
      }
    }
  }, [])

  return (
    <html id='__next' lang='en' dir={direction}>
      <head>
        <meta name='description' content={metadata.description} />
        <title>{metadata.title}</title>
      </head>
      <body className='flex is-full min-bs-full flex-auto flex-col'>
        <Provider>
          <ToastContainer position={themeConfig.toastPosition} draggable={false} />
          {children}
        </Provider>
      </body>
    </html>
  )
}

export default RootLayout
