import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, AutocompleteProps, TextField, TextFieldProps } from '@mui/material'
import React, { useMemo } from 'react'
import { FieldError } from 'react-hook-form'
import useSWR from 'swr'

interface IProps extends AutocompleteProps<any, undefined, false, true> {
  value: string[]
  textFieldProps?: TextFieldProps
  error?: FieldError
}

const PermissionsDropdown = ({ value, textFieldProps, error, ...props }: IProps) => {
  // const { data: optionsResponse } = useSWR(apiConfigs.routes.permissions.all, fetcher.get)
  // const options = optionsResponse?.data || []
  // const currentValue = useMemo(() => {
  //   return props.multiple
  //     ? options.filter((option: any) => value.includes(option.id))
  //     : options.find((o: any) => o.id == value) || null
  // }, [props.multiple, options, value])
  // return (
  //   <Autocomplete
  //     {...props}
  //     fullWidth
  //     options={options}
  //     getOptionLabel={(option: any) => option?.title}
  //     getOptionKey={(option: any) => option?.id}
  //     isOptionEqualToValue={(option: any, value: any) => option.id == value?.id}
  //     renderInput={params => (
  //       <TextField {...params} variant='outlined' label='Permissions' {...textFieldProps} error={!!error} />
  //     )}
  //     limitTags={1}
  //     defaultValue={currentValue}
  //     value={currentValue}
  //   />
  // )
}

export default PermissionsDropdown
