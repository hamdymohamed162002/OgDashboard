'use client'
import { useParams, useRouter } from 'next/navigation'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import ContainerForm from '../_components/ContainerForm'

const EditCategoryPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.Containers.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Containers.put(id as string), data)
      toast.success('Container updated successfully')
      router.replace('/Containers')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return <ContainerForm onSubmit={handleUpdateCategory} initialData={response?.Data} />
}

export default EditCategoryPage
