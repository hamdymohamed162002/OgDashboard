'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import CategoryForm from '../_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateCategoryPage = () => {
  const router = useRouter()

  const handleCreateCategory = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.VariantsTypes.post, data)
      toast.success('Variant type created successfully')
      router.replace('/Variantstype')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating variant type')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2'>
            <Link href='/Variantstype' className='hover:text-blue-600 cursor-pointer'>Variant Types List</Link>
            <span className='mx-2'>/</span>
            <span>Add New Variant Type</span>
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
