'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import CategoryForm from './_components/CategoryForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import useSWR from 'swr'

const CreateCategoryPage = () => {
  const router = useRouter()
  const {data:session}=useSession()
  const { data: response } = useSWR(apiConfigs.routes.Stores.get(session?.user?.StoreId as string), fetcher.get, {
    revalidateOnFocus: false
  })
  const handleCreateCategory = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Stores.MyProfile, data)
      toast.success('Profile Data created successfully')
      router.replace('/setting')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating category')
    }
  }
  return <CategoryForm initialData={response?.Data} onSubmit={handleCreateCategory} />
}

export default CreateCategoryPage
