'use client'

import { toast } from 'react-toastify'
// ** MUI Imports
import { FieldValues } from 'react-hook-form'
import { apiConfigs } from '@/configs/apiConfigs'
import { fetcher } from '@/@core/utils/clientHelpers'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import { CircularProgress, Stack } from '@mui/material'
import PaymentMethodsForm from '../_components/PaymentMethodsForm'

const UpdatePaymentMethod = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response, isLoading } = useSWR(apiConfigs.routes.paymentMethods.get(id as string), fetcher.get)

  const handleUpdatePaymentMethod = async (data: FieldValues) => {
    try {
      await fetcher.put(apiConfigs.routes.paymentMethods.put(id as string), data)
      toast.success('Payment Method Updated Successfully')
      router.replace('/payment-methods')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  if (isLoading)
    return (
      <Stack alignItems={'center'} justifyContent={'center'} width={'100%'} height={'100%'}>
        <CircularProgress />
      </Stack>
    )

  return <PaymentMethodsForm initialData={response?.data} isLoading={isLoading} onSubmit={handleUpdatePaymentMethod} />
}

export default UpdatePaymentMethod
