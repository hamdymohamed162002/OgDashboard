'use client'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import UserDropdown from '@components/layout/shared/UserDropdown'
import NavToggle from './NavToggle'
import UpdateStatus from '../horizontal/UpdateStatus'
import useSignalR from '@/@core/hooks/useSignalR'
// Util Imports
import { signOut } from 'next-auth/react'
import { toast } from 'react-toastify'
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'
import { useRouter } from 'next/navigation'

const NavbarContent = () => {
  const router = useRouter()
  const userToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  // useSignalR('http://141.98.153.90:8091/NotificationsHub', userToken || '', {
  //   OnNotificationRecived: (data: any) => {
  //     console.log('Notification Received:', data)
  //     if (data.type === 403) {
  //       signOut({ redirect: false, callbackUrl: '/login' })
  //       window.location.href = 'http://141.98.153.90:8091/'
  //       return
  //     }
  //     toast(data.body, {
  //       onClick: () => {
  //      router.push(`/assignments/${data.referance}/show`)
  //     }
  //     })
  //   }
  // })
  return (
    <div className={classnames(verticalLayoutClasses.navbarContent, 'flex items-center justify-between gap-4 is-full')}>
      <div className='flex items-center gap-4'>
        <NavToggle />
      </div>
      <div className='flex items-center gap-4'>
        <UpdateStatus />
        <UserDropdown />
      </div>
    </div>
  )
}

export default NavbarContent
