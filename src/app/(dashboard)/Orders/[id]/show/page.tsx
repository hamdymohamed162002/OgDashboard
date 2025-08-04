'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import Grid from '@mui/material/Grid'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import PreviewCardCards from '../../_components/PreviewCardCards'
import PreviewCardsActions from '../../_components/PreviewCardsActions'
import { FormProvider, useForm } from 'react-hook-form'
import { useSession } from 'next-auth/react'






import CategoryForm from '../../_components/CategoryForm'

import { toast } from 'react-toastify'

const EditCategoryPage = () => {

  const router = useRouter()
  const { id } = useParams()
  const { data: response, isLoading, mutate } = useSWR(apiConfigs.routes.assignments.get(id as string), fetcher.get)
  const { data: session } = useSession()
  const methods = useForm({ defaultValues: { provider: { id: 0, name: '' } } })
  const handleUpdateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.categories.put(id as string), data)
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
