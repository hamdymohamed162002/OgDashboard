'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import AddressesForm from '../../_components/AddressesForm'
import { useEffect } from 'react'

const CreateAddressPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const handleCreateAddress = async (data: any) => {
    const postData={
      ...data,
      providerId: id,
      contactPhoneExt: data?.contactPhoneExt?.countryCallingCode.replace(/^\+/, '')

    }
    try {
      await fetcher.post(apiConfigs.routes.addresses.post, postData)
      toast.success('Address created successfully')
      router.replace(`/providers/${id}`)
    } catch (error) {
      toast.error('Error creating address')
    }
  }

  return (
    <>
      <AddressesForm onSubmit={handleCreateAddress} />
    </>
  )
}

export default CreateAddressPage
