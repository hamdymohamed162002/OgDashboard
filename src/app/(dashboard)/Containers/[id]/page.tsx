'use client'
import { useParams, useRouter } from 'next/navigation'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import ContainerForm from '../_components/ContainerForm'
import Link from 'next/link'
import { Grid } from '@mui/material'

const EditContainerPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.Containers.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateContainer = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Containers.put(id as string), data)
      toast.success('Container updated successfully')
      router.replace('/containers')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/containers' className='hover:text-blue-600 cursor-pointer'>Containers List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>{response?.Data?.Name || 'Edit Container'}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <ContainerForm onSubmit={handleUpdateContainer} initialData={response?.Data} />
      </Grid>
    </Grid>
  )
}

export default EditContainerPage
