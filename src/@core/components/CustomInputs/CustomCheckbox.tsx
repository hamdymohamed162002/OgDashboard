// CustomCheckboxField.tsx
import React from 'react'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { Controller, Control } from 'react-hook-form'

// Define the type for the props
interface CustomCheckboxFieldProps {
  name: string
  control: Control<any> // Control type from react-hook-form
  label: string
}

const CustomCheckboxField: React.FC<CustomCheckboxFieldProps> = ({ name, control, label, ...props }) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={
            <Checkbox {...field} checked={field.value} onChange={e => field.onChange(e.target.checked)} {...props} />
          }
          label={label}
        />
      )}
    />
  )
}

export default CustomCheckboxField
