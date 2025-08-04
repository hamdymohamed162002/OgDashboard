'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import CouponsForm from '../_components/CouponsForm'
import React from 'react'

const EditCouponPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.coupons.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })
  const { data: CollectionResponse } = useSWR(apiConfigs.routes.CouponsCollections.list, fetcher.get)

  const handleUpdateCoupon = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.coupons.put(id as string), data)
      toast.success('Coupon updated successfully')
      router.replace('/coupons')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  const [SelectedCollection, setSelectedCollection] = React.useState<any>(CollectionResponse?.data?.length>0? CollectionResponse?.data?.find((collection: any) => collection.id === response?.couponsCollection?.id):null)
 
  console.log(response)
  return (
    <>
 {
  response && CollectionResponse &&      <CouponsForm initialData={
    {
      ...response?.data,
      discountValue: `${response?.data.discountValue}`,
      pointsValue: `${response?.data.pointsValue}`,
      minimumOrderValue: `${response?.data.minimumOrderValue}`,
      useCount: `${response?.data.useCount}`,
      usersCount: `${response?.data.usersCount}`,
      collection:CollectionResponse?.data?.length>0? CollectionResponse?.data?.find((collection: any) => collection.id === response?.couponsCollection?.id):null

    }
  } onSubmit={handleUpdateCoupon} />
 }
    </>
  )
}

export default EditCouponPage
