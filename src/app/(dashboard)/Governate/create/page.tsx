'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import CountriesForm from '../_components/CountriesForm'

const CreateCountryPage = () => {
  const router = useRouter()

  const handleCreateCountry = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Governorates.post, data)
      toast.success('Governate created successfully')
      router.replace('/Governate')
    } catch (error :any) {

      toast.error(error.message as string)
    }
  }
  return (
    <>
      <CountriesForm onSubmit={handleCreateCountry} />
    </>
  )
}

export default CreateCountryPage
