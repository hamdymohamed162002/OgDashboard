'use client'

import { apiConfigs } from '@/configs/apiConfigs'
import BannerForm from '../_components/BannerForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

export default function () {
  const router = useRouter()

  const createBanner = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.banners.post, data)
      toast.success('Banner Created Successfully')

      router.replace('/banners')
    } catch (error) {
      toast.error('Error Creating Banner')
    }
  }
  return <BannerForm onSubmit={createBanner} />
}
