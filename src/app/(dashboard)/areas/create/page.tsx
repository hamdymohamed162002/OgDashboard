'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import CountriesForm from '../_components/AreasForm'

const CreateAreaPage = () => {
  const router = useRouter()

  const handleCreateArea = (data: any) => {
    try {
      fetcher.post(apiConfigs.routes.areas.post, data)
      toast.success('Area created successfully')
      router.replace('/areas')
    } catch (error) {
      toast.error('Error creating area')
    }
  }
  return (
    <>
      <CountriesForm onSubmit={handleCreateArea} />
    </>
  )
}

export default CreateAreaPage
