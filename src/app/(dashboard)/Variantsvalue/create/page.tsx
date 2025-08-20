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
      await fetcher.post(apiConfigs.routes.VariantValues.post, data)
      toast.success('Variants value created successfully')
      router.replace('/Variantsvalue')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating variant value')
    }
  }
  return <CategoryForm onSubmit={handleCreateCategory} />
}

export default CreateCategoryPage
