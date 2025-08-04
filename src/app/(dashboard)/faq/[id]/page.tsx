'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import FaqForm from '../_components/FaqForm'

const EditFAQPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.faq.get(id as string), fetcher.get, { revalidateOnFocus: false })

  const handleUpdateFAQ = async (userData: any) => {
    try {
      await fetcher.put(apiConfigs.routes.faq.put(id as string), userData)
      toast.success('FAQ updated successfully')
      router.replace('/faq')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  return (
    <>
      <FaqForm initialData={response?.data} onSubmit={handleUpdateFAQ} />
    </>
  )
}

export default EditFAQPage
