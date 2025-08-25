'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import VariantValueForm from '../_components/VariantValueForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateVariantValuePage = () => {
  const router = useRouter()

  const handleCreateVariantValue = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.VariantValues.post, data)
      toast.success('Variants value created successfully')
      router.replace('/variant-values')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating variant value')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/variant-values' className='hover:text-blue-600 cursor-pointer'>Variant Values List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>Create New Variant Value</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <VariantValueForm onSubmit={handleCreateVariantValue} />
      </Grid>
    </Grid>
  )
}

export default CreateVariantValuePage
