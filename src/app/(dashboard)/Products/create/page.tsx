'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import CategoryForm from '../_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateCategoryPage = () => {
  const router = useRouter()

  const handleCreateCategory = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Products.post, data)
      toast.success('Product created successfully')
      router.replace('/Products')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating product')
    }
  }
  return <CategoryForm onSubmit={handleCreateCategory} />
}

export default CreateCategoryPage
