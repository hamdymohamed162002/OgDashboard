'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import ProvidersForm from '../_components/ProvidersForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateProviderPage = () => {
  const router = useRouter()

  const handleCreateProvider = async (data: any) => {
    try {
      let res =await fetcher.post(apiConfigs.routes.providers.post, data)
      toast.success('Provider created successfully')
console.log(res)
      router.replace('/providers')
    } catch (error:any) {
      console.log(error.message)
      toast.error(error.message||'Error creating Provider')
    }
  }
  return <ProvidersForm onSubmit={handleCreateProvider} />
}

export default CreateProviderPage
