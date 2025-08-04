'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Autocomplete, TextField } from '@mui/material'
import useSWR from 'swr'

type Blocks = {
  Id: string | number
  Name: string
}

type Props = {
  value?: (string | number)[] | null
  onChange: (selectedIds: (string | number)[]) => void
  label?: string
  isMultiSelect?: boolean
}

export default function BlocksMultiSelect({
  value = [],
  onChange,
  label = 'Blocks',
  isMultiSelect = true
}: Props) {
  const { data: BlocksResponse } = useSWR(apiConfigs.routes.Blocks.all, url => fetcher.get(url))

  const options = BlocksResponse?.Data || []

  const selectedOptions =
    value?.map(id => options.find((option: any) => option.Id === id)).filter(Boolean) as Blocks[] | null

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: Blocks) => option.Name}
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
