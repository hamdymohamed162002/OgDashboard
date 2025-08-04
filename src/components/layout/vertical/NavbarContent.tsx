'use client'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import UserDropdown from '@components/layout/shared/UserDropdown'
import NavToggle from './NavToggle'
import useSignalR from '@/@core/hooks/useSignalR'
// Util Imports
import { signOut } from 'next-auth/react'
import { toast } from 'react-toastify'
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActiveOutlined'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import { IconButton } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const NavbarContent = () => {
  const router = useRouter()
  const [hasNewNotification, setHasNewNotification] = useState(false)
  const userToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  useSignalR('http://141.98.153.90:8091/NotificationsHub', userToken || '', {
    OnNotificationRecived: (data: any) => {
      console.log('Notification Received:', data)
      if (data.type === 403) {
        signOut({ redirect: false, callbackUrl: '/login' })
        window.location.href = 'http://141.98.153.90:8091/'
        return
      }
      toast(data.body, {
        onClick: () => {
       router.push(`/assignments/${data.referance}/show`)
      }
      })
      setHasNewNotification(true)
    }
  })
  return (
    <div className={classnames(verticalLayoutClasses.navbarContent, 'flex items-center justify-between gap-4 is-full')}>
      <div className='flex items-center gap-4'>
        <NavToggle />
      </div>
      <div className='flex items-center'>
        <IconButton
          onClick={() => {
            router.push('/admin-notifications')
            setHasNewNotification(false)
          }}
        >
          {hasNewNotification ? <NotificationsActiveIcon /> : <NotificationsNoneIcon />}
        </IconButton>
        <UserDropdown />
      </div>
    </div>
  )
}

export default NavbarContent
