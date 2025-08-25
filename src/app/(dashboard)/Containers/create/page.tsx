'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import ContainerForm from '../_components/ContainerForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateContainerPage = () => {
  const router = useRouter()

  const handleCreateContainer = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.Containers.post, data)
      toast.success('Container created successfully')
      router.replace('/containers')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating Container')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/containers' className='hover:text-blue-600 cursor-pointer'>Containers List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>Add New Container</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <ContainerForm onSubmit={handleCreateContainer} />
      </Grid>
    </Grid>
  )
}

export default CreateContainerPage
