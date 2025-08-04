'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import CountriesForm from '../_components/CitiesForm'

const CreateCityPage = () => {
  const router = useRouter()

  const handleCreateCity = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.cities.post, data)
      toast.success('City created successfully')
      router.replace('/cities')
    } catch (error) {
      toast.error('Error creating city')
    }
  }
  return (
    <>
      <CountriesForm onSubmit={handleCreateCity} />
    </>
  )
}

export default CreateCityPage
