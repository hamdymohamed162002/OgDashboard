import React from 'react'
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import { Controller, Control } from 'react-hook-form'

interface CustomAutocompleteProps<T> extends Omit<AutocompleteProps<T, boolean, boolean, boolean>, 'renderInput'> {
  name: string
  control: Control<any>
  label: string
  defaultValue?: T | T[]
}

const CustomAutocomplete = <T,>({
  name,
  control,
  label,
  defaultValue,
  options,
  multiple = false,
  ...props
}: CustomAutocompleteProps<T>) => {
  console.log(props.value)
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <Autocomplete
          {...field}
          {...props}
          multiple={multiple}
          options={options ?? []}
          value={multiple ? field.value ?? [] : field.value ?? null} // Handle both cases
          onChange={(_, data) => field.onChange(data)}
          getOptionLabel={option => (option && typeof option === 'object' ? (option as any).name : '')}
          isOptionEqualToValue={(option: any, value) => option.id === (value as any)?.id}
          renderInput={params => (
            <TextField {...params} label={label} error={!!error} helperText={error ? error.message : ''} fullWidth />
          )}
        />
      )}
    />
  )
}

export default CustomAutocomplete
