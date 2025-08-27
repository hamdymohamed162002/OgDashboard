'use client'
import { useParams, useRouter } from 'next/navigation'
import ProductForm from '../_components/ProductForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import Link from 'next/link'
import { Grid } from '@mui/material'

const EditProductPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.Products.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateProduct = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Products.put(id as string), data)
      toast.success('Product updated successfully')
      router.replace('/Products')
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
            <Link href='/Products' className='hover:text-blue-600 cursor-pointer'>Products List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words text-[#303336]'>{response?.Data?.Name || 'Edit Product'}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <ProductForm onSubmit={handleUpdateProduct} initialData={response?.Data} />
      </Grid>
    </Grid>
  )
}

export default EditProductPage
