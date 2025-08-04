'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import UserForm from '../_components/UserForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateCustomerPage = () => {
  const router = useRouter()

  const handleCreateCustomer = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.customers.post, data)
      toast.success('Customer created successfully')
      router.replace('/customers')
    } catch (error:any) {
      toast.error( error?.message || 'Error creating customer')
    }
  }
  return <UserForm onSubmit={handleCreateCustomer} />
}

export default CreateCustomerPage
