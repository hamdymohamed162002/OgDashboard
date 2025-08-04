'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import AddressesForm from '../_components/AddressesForm'

const CreateAddressPage = () => {
  const router = useRouter()

  const handleCreateAddress = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.addresses.post, data)
      toast.success('Address created successfully')
      router.replace('/addresses')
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
