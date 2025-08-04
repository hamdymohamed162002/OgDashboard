'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import BannerForm from '../_components/BannerForm'

export default function () {
  const { id } = useParams()
  const router = useRouter()
  const { data: response, isLoading } = useSWR(apiConfigs.routes.banners.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const updateBanner = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.banners.put(id as string), data)
      toast.success('Banner Updated Successfully')

      router.replace('/banners')
    } catch (_) {
      toast.error('Error Updating Banner')
    }
  }

  return <BannerForm initialData={response?.data} isLoading={isLoading} onSubmit={updateBanner} />
}
