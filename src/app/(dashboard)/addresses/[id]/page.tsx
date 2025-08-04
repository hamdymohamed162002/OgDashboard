'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import AddressesForm from '../_components/AddressesForm'

const EditAddressPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.addresses.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateAddress = async (data: any) => {
    const editData = {
      ...data,
      contactPhoneExt: data?.contactPhoneExt?.countryCallingCode.replace(/^\+/, '')
    }
    try {
      await fetcher.put(apiConfigs.routes.addresses.put(id as string), editData)
      toast.success('Address updated successfully')
      router.replace('/addresses')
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
      <AddressesForm initialData={response?.data} onSubmit={handleUpdateAddress} />
    </>
  )
}

export default EditAddressPage
