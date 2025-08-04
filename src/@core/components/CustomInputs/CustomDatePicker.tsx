import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs, { Dayjs } from 'dayjs'
import React from 'react'
import { Control, Controller } from 'react-hook-form'

interface CustomDatePickerProps {
  name: string
  label: string
  onClear?: () => void
  control: Control<any>
  minDate?: Dayjs
  maxDate?: Dayjs
  fullWidth?: boolean
  error?: boolean

}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  name,
  label,
  onClear,
  control,
  minDate,
  maxDate,
  fullWidth = true,
  error
}) => {
  return (
    <Controller
      name={name}
      control={control}
      
      render={({ field: { onChange, value }}) => (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={label}
            className={`${fullWidth ? 'w-full' : ''} ${error ? 'Error' : ''} `}
            slotProps={{
              field: { clearable: true, onClear }
            }}
            value={value ? dayjs(value) : null}
            onChange={newValue => {
              onChange(dayjs(newValue).isValid() ? dayjs(newValue).toISOString() : null)
            }}
            minDate={minDate}
            maxDate={maxDate}
       
            
          />
        </LocalizationProvider>
      )}
    />
  )
}

export default CustomDatePicker
