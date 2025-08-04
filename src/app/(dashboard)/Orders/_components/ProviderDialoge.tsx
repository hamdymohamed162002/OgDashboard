import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Dialog, DialogActions, DialogContent } from '@mui/material'
import { toast } from 'react-toastify'
import AddressesForm from '../../addresses/_components/AddressesForm'
import useSWR, { KeyedMutator } from 'swr'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import { useForm } from 'react-hook-form'
import { useState } from 'react'

interface ProviderDialogeProps {
  open: boolean
  onClose: () => void
  orderId: string
  mutate: KeyedMutator<any>
}

export const ProviderDialoge = ({ open, onClose, orderId, mutate }: ProviderDialogeProps) => {
  const { control, handleSubmit } = useForm({
    defaultValues: { provider: { id: 0, name: '' } }
  })
const [loading, setLoading] = useState(false)
  const { data: response, isLoading } = useSWR(apiConfigs.routes.assignments.providers(orderId), fetcher.get)

  const submit = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.put(apiConfigs.routes.assignments.updateStatus(orderId), {
        providerId: data.provider.id,
        status: 4
      })

      toast.success('Assignment Assigned Successfully')
      mutate()
      onClose()
    } catch (error) {
      toast.error('Something went wrong')
    }
    finally{
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} component={'form'} onSubmit={handleSubmit(submit)}>
      <DialogContent sx={{ width: 400 }}>
        <CustomAutocomplete
          control={control}
          label='Provider'
          name='provider'
          options={response?.data || []}
          loading={isLoading}
          getOptionLabel={(option: any) => option.name}
        />
      </DialogContent>
      <DialogActions>
        <Button disabled={loading} variant='contained' type='submit'>
        
        {
          loading ? 'Assigning...' : 'Assign'
        }
        </Button>
        <Button type='button' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}
