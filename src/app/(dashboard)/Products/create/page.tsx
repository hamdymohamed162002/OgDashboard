'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import ProductForm from '../_components/ProductForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateProductPage = () => {
  const router = useRouter()

  const handleCreateProduct = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Products.post, data)
      toast.success('Product created successfully')
      router.replace('/products')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating product')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2'>
            <Link href='/products' className='hover:text-blue-600 cursor-pointer'>Products List</Link>
            <span className='mx-2'>/</span>
            <span>Add New Product</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <ProductForm onSubmit={handleCreateProduct} />
      </Grid>
    </Grid>
  )
}

export default CreateProductPage
