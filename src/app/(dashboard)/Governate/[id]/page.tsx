'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import CountriesForm from '../_components/CountriesForm'

const EditCountryPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.Governorates.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCountry = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Governorates.put(id as string), data)
      toast.success('Governate updated successfully')
      router.replace('/Governate')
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
      <CountriesForm initialData={response?.Data} onSubmit={handleUpdateCountry} />
    </>
  )
}

export default EditCountryPage
