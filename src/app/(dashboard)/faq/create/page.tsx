'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import FaqForm from '../_components/FaqForm'

const CreateFAQPage = () => {
  const router = useRouter()

  const handleCreateFAQ = (userData: any) => {
    try {
      fetcher.post(apiConfigs.routes.faq.post, userData)
      toast.success('FAQ created successfully')
      router.replace('/faq')
    } catch (error) {
      toast.error('Error creating FAQ')
    }
  }
  return (
    <>
      <FaqForm onSubmit={handleCreateFAQ} />
    </>
  )
}

export default CreateFAQPage
