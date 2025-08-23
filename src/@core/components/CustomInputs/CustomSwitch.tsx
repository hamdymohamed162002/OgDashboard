import React from 'react'
import { Switch, FormControlLabel } from '@mui/material'
import { Controller, Control } from 'react-hook-form'

interface CustomSwitchProps {
  name: string
  control: Control<any>
  label: string
  defaultValue?: boolean
  helperText?: string
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
  onChange?: (checked: boolean) => void
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  name,
  control,
  label,
  defaultValue = false,
  helperText,
  color = 'primary',
  onChange
}) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <div>
          <FormControlLabel
            control={
              <Switch
                {...field}
                checked={!!field.value}
                onChange={e =>
                {
                   field.onChange(e.target.checked)
                   onChange?.(e.target.checked)
                }
                }
                color={color}
              />
            }
            label={label}
          />
          {helperText && !error && <p style={{ color: '#6c757d', fontSize: '0.75rem' }}>{helperText}</p>}
          {error && <p style={{ color: '#d32f2f', fontSize: '0.75rem' }}>{error.message}</p>}
        </div>
      )}
    />
  )
}

export default CustomSwitch
