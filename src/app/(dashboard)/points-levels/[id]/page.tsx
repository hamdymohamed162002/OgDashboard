'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import PointsLevelForm from '../_components/PointsLevelsForm'

const EditPointsLevel = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.pointsLevels.get(id as string), fetcher.get)

  const handleUpdatePointsLevel = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.pointsLevels.put(id as string), data)
      toast.success('Points Level updated successfully')
      router.replace('/points-levels')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  return <PointsLevelForm initialData={response?.data} onSubmit={handleUpdatePointsLevel} />
}

export default EditPointsLevel
