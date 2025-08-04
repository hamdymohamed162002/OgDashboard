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
      await fetcher.post(apiConfigs.routes.VariantsTypes.post, data)
      toast.success('Variant type created successfully')
      router.replace('/Variantstype')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating variant type')
    }
  }
  return <CategoryForm onSubmit={handleCreateCategory} />
}

export default CreateCategoryPage
