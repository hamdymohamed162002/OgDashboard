import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Dialog, DialogActions, DialogContent } from '@mui/material'
import { toast } from 'react-toastify'
import UserForm from '../../customers/_components/UserForm'
import { useState } from 'react'

interface CustomerFormDialogProps {
  open: boolean
  onClose: () => void
}

export const CustomerFormDialog = ({ open, onClose }: CustomerFormDialogProps) => {
    const [loading, setLoading] = useState(false)
  const handleCreateCustomer = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.post(apiConfigs.routes.customers.post, {...data})
      toast.success('Customer created successfully')
      onClose()
    } catch (error) {
      toast.error('Error creating customer')
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg">
      <DialogContent>
        <UserForm loading={loading} onSubmit={handleCreateCustomer} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  )
}
