'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import CouponsForm from '../_components/CouponsForm'

const CreateCouponPage = () => {
  const router = useRouter()

  const handleCreateCoupon = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.CouponsCollections.post, data)
      toast.success('Collection created successfully')
      router.replace('/CouponsCollections')
    } catch (error) {
    
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return (
    <>
      <CouponsForm onSubmit={handleCreateCoupon} />
    </>
  )
}

export default CreateCouponPage
