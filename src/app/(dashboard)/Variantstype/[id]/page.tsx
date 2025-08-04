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
  const { data: response } = useSWR(apiConfigs.routes.VariantsTypes.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.VariantsTypes.put(id as string), data)
      toast.success('Variant type updated successfully')
      router.replace('/Variantstype')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return <CategoryForm onSubmit={handleUpdateCategory} initialData={response?.Data} />
}

export default EditCategoryPage
