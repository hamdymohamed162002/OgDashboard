'use client'
import { useParams, useRouter } from 'next/navigation'
import CategoryForm from '../_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'

const EditCategoryPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.VariantValues.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.VariantValues.put(id as string), data)
      toast.success('Category updated successfully')
      router.replace('/categories')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return <CategoryForm onSubmit={handleUpdateCategory} initialData={response?.data} />
}

export default EditCategoryPage
