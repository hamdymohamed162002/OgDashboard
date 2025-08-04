import React from 'react'
import TextField, { TextFieldProps } from '@mui/material/TextField'
import { Controller, Control } from 'react-hook-form'

interface CustomTextFieldProps extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur'> {
  name: string
  control: Control<any>
  label: string
  defaultValue?: string | number
  valueType?: 'string' | 'number'
  helperText?: string
}

const CustomTextField: React.FC<CustomTextFieldProps> = ({
  name,
  control,
  label,
  defaultValue = '',
  valueType = 'string',
  helperText,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          label={label}
          error={!!error}
          helperText={error?.message ?? helperText}
          fullWidth
          {...props}
          onChange={e => {
            const value = e.target.value
            field.onChange(valueType === 'number' ? (value === '' ? '' : Number(value)) : value)
          }}
          value={valueType === 'number' && field.value !== '' ? Number(field.value) : field.value}
        />
      )}
    />
  )
}

export default CustomTextField
