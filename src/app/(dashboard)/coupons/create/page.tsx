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
      await fetcher.post(apiConfigs.routes.coupons.post, data)
      toast.success('Coupon created successfully')
      router.replace('/coupons')
    } catch (error : any) {
    
      toast.error( error?.message ||'Error creating coupon')
    }
  }
  return (
    <>
      <CouponsForm onSubmit={handleCreateCoupon} />
    </>
  )
}

export default CreateCouponPage
