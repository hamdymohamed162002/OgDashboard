'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import NotificationsForm from '../_components/NotificationsForm'

export default function () {
  const { id } = useParams()
  const router = useRouter()
  const { data: response, isLoading } = useSWR(apiConfigs.routes.notifications.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const updateAd = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.notifications.put(id as string), data)
      toast.success('Notification Updated Successfully')

      router.replace('/ads')
    } catch (_) {
      toast.error('Error Updating Notification')
    }
  }

  return <NotificationsForm initialData={response?.data} isLoading={isLoading} onSubmit={updateAd} />
}
