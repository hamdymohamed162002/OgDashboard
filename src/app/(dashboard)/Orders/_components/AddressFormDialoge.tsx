import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Dialog, DialogActions, DialogContent } from '@mui/material'
import { toast } from 'react-toastify'
import AddressesForm from '../../addresses/_components/AddressesForm'
import { useState } from 'react'

interface AddressFormDialogProps {
  open: boolean
  onClose: () => void
  userId?: number
  ReftchAdrees?: () => void
}

export const AddressFormDialog = ({ open, onClose, userId ,ReftchAdrees}: AddressFormDialogProps) => {
  const [loading, setLoading] = useState(false)
  const handleCreateAddress = async (data: any) => {

   
    setLoading(true)
    try {
      await fetcher.post(apiConfigs.routes.addresses.post, data)
      toast.success('Address created successfully')
      onClose()
      if(ReftchAdrees)
        {
          ReftchAdrees()
        }
    } catch (error) {
      toast.error('Error creating address')
    }finally{
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogContent>
        <AddressesForm loading={loading} onSubmit={handleCreateAddress} userId={userId} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  )
}
