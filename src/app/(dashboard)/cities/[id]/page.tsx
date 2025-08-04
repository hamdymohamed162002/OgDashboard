'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import CitiesForm from '../_components/CitiesForm'

const EditCityPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.cities.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCity = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.cities.put(id as string), data)
      toast.success('City updated successfully')
      router.replace('/cities')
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
     {response?.data && <CitiesForm initialData={response?.data} onSubmit={handleUpdateCity} /> } 
    </>
  )
}

export default EditCityPage
