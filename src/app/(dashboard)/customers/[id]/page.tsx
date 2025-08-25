'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import UserForm from '../_components/UserForm'
import { toast } from 'react-toastify'
import Link from 'next/link'
import { Grid } from '@mui/material'


const EditCustomer = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.customers.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCustomer = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.customers.put(id as string), data)
      toast.success('Customer updated successfully')
      router.replace('/customers')
    } catch (error) {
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
            <Link href='/customers' className='hover:text-blue-600 cursor-pointer'>Customers list</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>{response?.Data?.Name || 'Customer Details'}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <UserForm initialData={response?.Data} onSubmit={handleUpdateCustomer} />
      </Grid>
    </Grid>
  )
}

export default EditCustomer
