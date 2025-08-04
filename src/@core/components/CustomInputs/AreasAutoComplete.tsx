'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, TextField } from '@mui/material'
import useSWR from 'swr'

type areas = {
  Id: string | number
  Name: string
}

type Props = {
  value?: (string | number)[] | null
  onChange: (selectedIds: (string | number)[]) => void
  label?: string
  isMultiSelect?: boolean
}

export default function AreasMultiSelect({
  value = [],
  onChange,
  label = 'areas',
  isMultiSelect = true
}: Props) {
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.areas.all, url => fetcher.get(url))

  const options = categoriesResponse?.Data || []

  const selectedOptions =
    value?.map(id => options.find((option: any) => option.Id === id)).filter(Boolean) as areas[] | null

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: areas) => option.Name}
      onChange={(_, selected) => {
        const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
        onChange(selectedArr.map(option => option.Id))
      }}
      renderInput={params => <TextField {...params} label={label} variant='outlined' fullWidth />}
      isOptionEqualToValue={(option, value) => option.Id === value.Id}
      value={selectedOptions || []}
    />
  )
}
