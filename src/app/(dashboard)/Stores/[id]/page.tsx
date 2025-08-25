'use client'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import StoreForm from '../_components/StoreForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import NextBreadcrumb from '@/@layouts/components/vertical/Breadcrumb'
import { Grid } from '@mui/material'

const EditStorePage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.Stores.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateStore = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Stores.put(id as string), data)
      toast.success('Store updated successfully')
      router.replace('/stores')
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
            <Link href='/stores' className='hover:text-blue-600 cursor-pointer'>Stores List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>{response?.Data?.Name || 'Edit Store'}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <StoreForm onSubmit={handleUpdateStore} initialData={response?.Data} />
      </Grid>
    </Grid>
  )
}

export default EditStorePage
