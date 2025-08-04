'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import ProvidersForm from '../_components/PointsLevelsForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreatePointsLevelPage = () => {
  const router = useRouter()

  const handleCreatePointsLevel = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.pointsLevels.post, data)
      toast.success('Points Level created successfully')
      router.replace('/points-levels')
    } catch (error) {
      toast.error((error as any)?.message || 'Error creating points level')
    }
  }
  return <ProvidersForm onSubmit={handleCreatePointsLevel} />
}

export default CreatePointsLevelPage
