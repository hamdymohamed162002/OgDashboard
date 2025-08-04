'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import ContainerForm from '../_components/ContainerForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateContainerPage = () => {
  const router = useRouter()

  const handleCreateContainer = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Containers.post, data)
      toast.success('Container created successfully')
      router.replace('/Containers')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating Container')
    }
  }
  return <ContainerForm onSubmit={handleCreateContainer} />
}

export default CreateContainerPage
