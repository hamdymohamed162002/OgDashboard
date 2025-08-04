'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'
import AddressesForm from '../../_components/AddressesForm'
import { Suspense, useEffect, useState } from 'react'
import Loading from '@/app/(dashboard)/admin-notifications/loading'
import useSWR from 'swr'
import axiosInstance from '@/@core/utils/axiosInstance'

const CreateAddressPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const searchParams = useSearchParams()
 const [addresData, setAddressData] = useState<any>({})
 const [loading, setLoading] = useState(true)


useEffect(()=>{


  if(searchParams.get('Address')){
axiosInstance.get(apiConfigs.routes.addresses.get(searchParams.get('Address') as string)).then((response)=>{
  const addressData = response.data

  setLoading(false)
    setAddressData(addressData)
  }).catch((error)=>{
    console.log(error)
    setLoading(false)
  })
  }
  
},[searchParams.get('Address')])

  const handleCreateAddress = async (data: any) => {
    const postData={
      ...data,
      providerId: id,
      contactPhoneExt: data?.contactPhoneExt?.countryCallingCode.replace(/^\+/, '')

    }
    try {
      await fetcher.put(apiConfigs.routes.addresses.put(searchParams.get('Address') as string), postData)
      toast.success('Address created successfully')
      router.replace(`/providers/${id}`)
    } catch (error) {
      toast.error('Error creating address')
    }
  }

  return (
    <>
    <Suspense fallback={<Loading />}>
   {
    loading ? <Loading /> : <AddressesForm initialData={addresData?.data} onSubmit={handleCreateAddress} />
   }
    </Suspense>
 
    </>
  )
}

export default CreateAddressPage
