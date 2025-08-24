'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import SettingForm from '../_components/SettingForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreateSettingPage = () => {
  const router = useRouter()

  const handleCreateSetting = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.categories.post, data)
      toast.success('Setting created successfully')
      router.replace('/settings')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating setting')
    }
  }
  return <SettingForm onSubmit={handleCreateSetting} />
}

export default CreateSettingPage
