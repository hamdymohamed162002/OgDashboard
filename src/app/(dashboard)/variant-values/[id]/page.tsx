'use client'
import { useParams, useRouter } from 'next/navigation'
import VariantValueForm from '../_components/VariantValueForm'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import Link from 'next/link'
import { Grid } from '@mui/material'

const EditVariantValuePage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response } = useSWR(apiConfigs.routes.VariantValues.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateVariantValue = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.VariantValues.put(id as string), data)
      toast.success('Variant value updated successfully')
      router.replace('/variant-values')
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
            <Link href='/variant-values' className='hover:text-blue-600 cursor-pointer'>Variant Values List</Link>
            <span className='mx-1 md:mx-2'>/</span>
            <span className='break-words'>{response?.Data?.Name || 'Edit Variant Value'}</span>
          </div>
        </div>
      </Grid>
      <Grid item xs={12}>
        <VariantValueForm onSubmit={handleUpdateVariantValue} initialData={response?.Data} />
      </Grid>
    </Grid>
  )
}

export default EditVariantValuePage
