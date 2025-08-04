'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import UserForm from '../_components/UserForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateAdminPage = () => {
  const router = useRouter()

  const handleCreateAdmin = async (userData: any) => {
    try {
      await fetcher.post(apiConfigs.routes.users.post, userData)
      toast.success('Admin created successfully')
      router.replace('/admin-users')
    } catch (error) {

      toast.error((error as any)?.message || 'Error creating admin')
    }
  }
  return <UserForm onSubmit={handleCreateAdmin} />
}

export default CreateAdminPage
