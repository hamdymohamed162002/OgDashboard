import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, AutocompleteProps, TextField, TextFieldProps } from '@mui/material'
import React, { useMemo } from 'react'
import { FieldError } from 'react-hook-form'
import useSWR from 'swr'

interface IProps extends Omit<AutocompleteProps<any, undefined, false, true>, 'options'> {
  value: number[] | number | null
  textFieldProps?: TextFieldProps
  error?: FieldError
}

const UsersDropdown = ({ value, textFieldProps, error, ...props }: IProps) => {
  const { data: optionsResponse } = useSWR(apiConfigs.routes.users.all, fetcher.get)

  const options = optionsResponse?.data || []
  const currentValue = useMemo(() => {
    return props.multiple
      ? options.filter((option: any) => (value as number[]).includes(option.id))
      : options.find((o: any) => o.id == value) || null
  }, [props.multiple, options, value])

  return (
    <Autocomplete
      {...props}
      fullWidth
      options={options.filter((x: { userName: string }) => !!x.userName)}
      getOptionLabel={(option: any) => option?.userName}
      getOptionKey={(option: any) => option?.id}
      isOptionEqualToValue={(option: any, value: any) => option.id == value?.id}
      renderInput={params => (
        <TextField {...params} variant='outlined' label='Users' {...textFieldProps} error={!!error} />
      )}
      limitTags={1}
      defaultValue={currentValue}
      value={currentValue}
    />
  )
}

export default UsersDropdown
