import AccessTimeIcon from '@mui/icons-material/AccessTime'
import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import React from 'react'
import { Control, Controller } from 'react-hook-form'

interface CustomTimePickerProps {
  name: string
  label: string
  onClear?: () => void
  control: Control<any>
}

const CustomTimePicker: React.FC<CustomTimePickerProps> = ({ name, label, onClear, control }) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <TimePicker
            label={label}
            className='w-full'
            slotProps={{
              field: { clearable: true, onClear }
            }}
            value={value ? dayjs(value) : null}
            onChange={newValue => {
              onChange(dayjs(newValue).isValid() ? dayjs(newValue).toISOString() : null)
            }}
          />
        </LocalizationProvider>
      )}
    />
  )
}

export default CustomTimePicker
