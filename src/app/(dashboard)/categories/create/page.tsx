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
      await fetcher.post(apiConfigs.routes.categories.post, data)
      toast.success('Category created successfully')
      router.replace('/categories')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating category')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/categories' className='hover:text-blue-600 cursor-pointer'>Categories List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>Add New Category</span>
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
