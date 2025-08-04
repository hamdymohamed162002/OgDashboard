'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import PointsEarnMethodsForm from '../_components/PointsEarnMethodsForm'

const EditPointsEarnMethods = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.pointsEarnMethods.get(id as string), fetcher.get)

  const handleUpdatePointsEarnMethod = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.pointsEarnMethods.put(id as string), data)
      toast.success('Points Earn Method updated successfully')
      router.replace('/points-earn-methods')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  return <PointsEarnMethodsForm initialData={response?.data} onSubmit={handleUpdatePointsEarnMethod} />
}

export default EditPointsEarnMethods
