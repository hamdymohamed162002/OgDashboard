'use client'
import CustomButton from '@/@core/components/mui/Button'
import DeleteOutlineOutlined from '@mui/icons-material/DeleteOutlineOutlined'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'
import { toast } from 'react-toastify'

interface IProps {
  isIcon: boolean
  onDelete: () => Promise<void>
  title?: string
  description?: string
  mutate?: undefined | (() => void)
  buttonLabel?: string
}

export default function DeleteConfirmDialog({
  isIcon,
  onDelete,
  title = 'Delete Item',
  description = 'Are you sure you want to delete this item?',
  mutate = undefined,
  buttonLabel = 'Delete'
}: IProps) {
  const [open, setOpen] = useState(false)

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleDelete = async () => {
    try {
      await onDelete()
      if (mutate) mutate()
      toast.success('Item deleted successfully')
      handleClose()
    } catch (error) {
      toast.error(`Error deleting item`)
    }
  }

  return (
    <>
      {isIcon ? (
        <DeleteOutlineOutlined color='error' className='cursor-pointer' onClick={handleClickOpen} />
      ) : (
        <CustomButton onClick={handleClickOpen} type='submit' color='error' variant='outlined'>
          {buttonLabel}
        </CustomButton>
      )}
      <Dialog open={open} onClose={handleClose} aria-labelledby='dialog-title' fullWidth>
        <DialogTitle id='dialog-title'>{title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{description}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' color='secondary' autoFocus onClick={handleClose}>
            Cancel
          </Button>
          <Button variant='contained' color='error' onClick={handleDelete}>
            {buttonLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
