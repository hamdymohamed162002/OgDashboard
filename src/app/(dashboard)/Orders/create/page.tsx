'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import OrderForm from '../_components/OrderForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateOrderPage = () => {
  const router = useRouter()
const [loading, setLoading] = useState(false)
  const handleCreateAssignment = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.post(apiConfigs.routes.assignments.post, data)
      toast.success('Assignment created successfully')
      router.replace('/Orders')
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
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/Orders' className='hover:text-blue-600 cursor-pointer'>Orders List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>Add New Order</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <OrderForm onSubmit={handleCreateAssignment} />
      </Grid>
    </Grid>
  )
}

export default CreateOrderPage
