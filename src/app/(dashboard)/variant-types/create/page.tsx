'use client'
import { apiConfigs } from '@/configs/apiConfigs'
import VariantTypeForm from '../_components/VariantTypeForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Grid } from '@mui/material'

const CreateVariantTypePage = () => {
  const router = useRouter()

  const handleCreateVariantType = async (data: any) => {
    try {
      await fetcher.post(apiConfigs.routes.VariantsTypes.post, data)
      toast.success('Variant type created successfully')
      router.replace('/variant-types')
    } catch (err: any) {

      toast.error(err?.message || 'Error creating variant type')
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2 flex flex-wrap items-center gap-1'>
            <Link href='/variant-types' className='hover:text-blue-600 cursor-pointer'>Variant Types List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>Add New Variant Type</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <VariantTypeForm onSubmit={handleCreateVariantType} />
      </Grid>
    </Grid>
  )
}

export default CreateVariantTypePage
