'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, TextField } from '@mui/material'
import useSWR from 'swr'

type OptionType = {
  Id: string | number
  Name: string
}

type Props = {
  value?: (string | number)[]
  onChange: (selectedIds: (string | number)[]) => void
  label?: string
  isMultiSelect?: boolean
}

export default function ContainerAutoComplete({
  value = [],
  onChange,
  label = 'Container',
  isMultiSelect = true
}: Props) {
  const { data: containersResponse } = useSWR(apiConfigs.routes.Containers.all, url => fetcher.get(url))
  const options: OptionType[] = containersResponse?.Data || []

  let selectedOptions: OptionType[] | OptionType | null = null

  if (isMultiSelect) {
    selectedOptions = value
      .map(id => options.find(option => option.Id === id))
      .filter(Boolean) as OptionType[]
  } else if (value.length > 0) {
    const found = options.find(option => option.Id === value[0]) || null
    selectedOptions = found
  }

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: OptionType) => option.Name}
      value={selectedOptions as any}
      onChange={(_, selected) => {
        if (isMultiSelect) {
          onChange((selected as OptionType[]).map(option => option.Id))
        } else {
          const single = selected as OptionType | null
          onChange(single ? [single.Id] : [])
        }
      }}
      renderInput={params => <TextField {...params} label={label} variant='outlined' fullWidth />}
      isOptionEqualToValue={(option, value) => option.Id === value.Id}
    />
  )
}
