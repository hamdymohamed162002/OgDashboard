'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import CompanyForm from '../_components/CompanyForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateProviderPage = () => {
  const router = useRouter()

  const handleCreateProvider = async (data: any) => {
    try {
      let res = await fetcher.post(apiConfigs.routes.Company.post, data)
      toast.success('Company created successfully')
    
      router.replace('/Compines')
    } catch (error: any) {
      console.log(error.message)
      toast.error(error.message || 'Error creating Company')
    }
  }
  return <CompanyForm onSubmit={handleCreateProvider} />
}

export default CreateProviderPage
