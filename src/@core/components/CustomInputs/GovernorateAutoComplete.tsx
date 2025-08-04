'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, TextField } from '@mui/material'
import useSWR from 'swr'

type Governorates = {
  Id: string | number
  Name: string
}

type Props = {
  value?: (string | number)[] | null
  onChange: (selectedIds: (string | number)[]) => void
  label?: string
  isMultiSelect?: boolean
}

export default function GovernoratesMultiSelect({
  value = [],
  onChange,
  label = 'Governorates',
  isMultiSelect = true
}: Props) {
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.Governorates.all, url => fetcher.get(url))
  const options = categoriesResponse?.Data || []

  let selectedOptions: Governorates[] | Governorates | null = null

  if (isMultiSelect) {
    selectedOptions = value
      ?.map(id => options.find((option: any) => option.Id === id))
      .filter(Boolean) as Governorates[]
  } else if (value && value.length > 0) {
    selectedOptions = options.find((option: any) => option.Id === value[0]) || null
  }

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: Governorates) => option.Name}
      value={selectedOptions as any}
      onChange={(_, selected) => {
        if (isMultiSelect) {
          const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
          onChange(selectedArr.map(option => option.Id))
        } else {
          const single = selected as Governorates | null
          onChange(single ? [single.Id] : [])
        }
      }}
      renderInput={params => <TextField {...params} label={label} variant='outlined' fullWidth />}
      isOptionEqualToValue={(option, value) => option.Id === value.Id}
    />
  )
}
