'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import UserForm from '../_components/UserForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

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
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2'>
            <Link href='/customers' className='hover:text-blue-600 cursor-pointer'>Customers List</Link>
            <span className='mx-2'>/</span>
            <span>Add New Customer</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <UserForm onSubmit={handleCreateCustomer} />
      </Grid>
    </Grid>
  )
}

export default CreateCustomerPage
