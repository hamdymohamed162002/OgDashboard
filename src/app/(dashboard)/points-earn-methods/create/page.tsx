'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import PointsEarnMethodsForm from '../_components/PointsEarnMethodsForm'
import { apiConfigs } from '@/configs/apiConfigs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const CreatePointsEarnMethodsPage = () => {
  const router = useRouter()

  const handleCreatePointsEarnMethod = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.pointsEarnMethods.post, data)
      toast.success('Points Earn Method created successfully')
      router.replace('/points-earn-methods')
    } catch (error) {
      toast.error('Error creating points Earn Method')
    }
  }
  return <PointsEarnMethodsForm onSubmit={handleCreatePointsEarnMethod} />
}

export default CreatePointsEarnMethodsPage
