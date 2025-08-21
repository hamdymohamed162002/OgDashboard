'use client'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import CategoryForm from '../_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import NextBreadcrumb from '@/@layouts/components/vertical/Breadcrumb'
import { Grid } from '@mui/material'

const EditCategoryPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.Stores.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Stores.put(id as string), data)
      toast.success('Store updated successfully')
      router.replace('/Stores')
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
          <div className='text-sm text-gray-600 mb-2'>
            <Link href='/Stores' className='hover:text-blue-600 cursor-pointer'>Stores List</Link>
            <span className='mx-2'>/</span>
            <span>{response?.Data?.Name}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <CategoryForm onSubmit={handleUpdateCategory} initialData={response?.Data} />
      </Grid>
    </Grid>
  )
}

export default EditCategoryPage
