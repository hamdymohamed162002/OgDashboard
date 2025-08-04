'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import AreasForm from '../_components/AreasForm'

const EditAreaPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.areas.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateArea = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.areas.put(id as string), data)
      toast.success('Area updated successfully')
      router.replace('/areas')
    } catch (error) {
      toast.error('Error updating area')
    }
  }

  return (
    <>
      <AreasForm initialData={response?.data} onSubmit={handleUpdateArea} />
    </>
  )
}

export default EditAreaPage
