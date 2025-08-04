'use client'

import { apiConfigs } from '@/configs/apiConfigs'
import NotificationsForm from '../_components/NotificationsForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

export default function () {
  const router = useRouter()

  const createNotification = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.notifications.post, data)
      toast.success('Notifiation Created Successfully')

      router.replace('/notifications')
    } catch (error) {
      toast.error((error as any)?.message||'Error Creating Notification')
    }
  }
  return <NotificationsForm onSubmit={createNotification} />
}
