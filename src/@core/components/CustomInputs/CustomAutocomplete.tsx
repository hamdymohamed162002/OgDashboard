import React from 'react'
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import { Controller, Control } from 'react-hook-form'

interface CustomAutocompleteProps<T> extends Omit<AutocompleteProps<T, boolean, boolean, boolean>, 'renderInput'> {
  name: string
  control: Control<any>
  label: string
  defaultValue?: T | T[]
  handleChange?: (data: T | T[]) => void
  notUniqe?: boolean
}

const CustomAutocomplete = <T,>({
  name,
  control,
  label,
  defaultValue,
  fullWidth = true,
  options=[],
  handleChange,
  notUniqe,
  ...props
}: CustomAutocompleteProps<T>) => {
  // Deduplicate options by name

  const uniqueOptions = Array.from(
    new Map(options?.map((option: any) => [option.name, option])).values()
  );

console.log(defaultValue)
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <Autocomplete
          {...field}
          {...props}
          options={notUniqe? options : uniqueOptions}

          isOptionEqualToValue={(option:any, value:any) => option?.id === value?.id}
          onChange={(_, data:any) =>
          {
            field.onChange(data)
            handleChange && handleChange(data)
          }
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              error={!!error}
              helperText={error ? error.message : ''}
              fullWidth
            />
          )}
        />
      )}
    />
  );
};


export default CustomAutocomplete
