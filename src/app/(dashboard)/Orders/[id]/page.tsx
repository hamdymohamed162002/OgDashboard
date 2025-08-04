'use client'
import { useParams, useRouter } from 'next/navigation'
import ItemsForm from '../_components/AssignmentsForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import { useState } from 'react'

const EditAssignmentPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.assignments.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })
const [loading, setLoading] = useState(false)
  const handleUpdateAssignment = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.put(apiConfigs.routes.services.put(id as string), data)
      toast.success('Assignment updated successfully')
      router.replace('/assignments')
      setLoading(false)
    } catch (error) {
      setLoading(false)
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return <ItemsForm loading={loading} onSubmit={handleUpdateAssignment} initialData={response?.data} />
}

export default EditAssignmentPage
