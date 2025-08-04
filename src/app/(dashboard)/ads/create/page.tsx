'use client'

import { apiConfigs } from '@/configs/apiConfigs'
import AdsForm from '../_components/AdsForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

export default function () {
  const router = useRouter()

  const createAd = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.ads.post, data)
      toast.success('Ad Created Successfully')

      router.replace('/ads')
    } catch (error) {
      toast.error((error as any)?.message ||'Error Creating Ad')
    }
  }
  return <AdsForm onSubmit={createAd} />
}
