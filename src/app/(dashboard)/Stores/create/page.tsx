'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import CategoryForm from '../_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import NextBreadcrumb from '@/@layouts/components/vertical/Breadcrumb'
import { Grid } from '@mui/material'

const CreateCategoryPage = () => {
  const router = useRouter()

  const handleCreateCategory = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Stores.post, data)
      toast.success('Store created successfully')
      router.replace('/Stores')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating Store')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2'>
            <Link href='/Stores' className='hover:text-blue-600 cursor-pointer'>Stores List</Link>
            <span className='mx-2'>/</span>
            <span>Add New Store</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <CategoryForm onSubmit={handleCreateCategory} />
      </Grid>
    </Grid>
  )
}

export default CreateCategoryPage
