'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import OrderForm from '../_components/OrderForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const CreateOrderPage = () => {
  const router = useRouter()
const [loading, setLoading] = useState(false)
  const handleCreateAssignment = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.post(apiConfigs.routes.assignments.post, data)
      toast.success('Assignment created successfully')
      router.replace('/orders')
      setLoading(false)
    } catch (error) {
      setLoading(false)
     if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return <OrderForm  onSubmit={handleCreateAssignment} />
}

export default CreateOrderPage
