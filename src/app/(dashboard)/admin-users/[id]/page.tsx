'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import UserForm from '../_components/UserForm'
import { toast } from 'react-toastify'

const EditAdmin = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.users.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateAdmin = async (userData: any) => {
    try {
      await fetcher.put(apiConfigs.routes.users.put(id as string), userData)
      toast.success('Admin updated successfully')
      router.replace('/admin-users')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  return <UserForm initialData={response?.data} onSubmit={handleUpdateAdmin} />
}

export default EditAdmin
