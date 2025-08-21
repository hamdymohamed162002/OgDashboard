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
  areaId?: string | number | null
}

export default function BlocksMultiSelect({
  value = [],
  onChange,
  label = 'Blocks',
  isMultiSelect = true,
  areaId
}: Props) {
  const { data: BlocksResponse, error } = useSWR(
    areaId ? apiConfigs.routes.Blocks.ByArea(areaId.toString()) : null,
    url => fetcher.get(url)
  )

  const options = BlocksResponse?.Data || []
  
  // Handle both single and multi-select modes
  let selectedOptions: Blocks[] | Blocks | null = null
  
  if (isMultiSelect) {
    // Multi-select: value should be an array of IDs, convert to array of objects
    selectedOptions = value
      ?.map(id => options.find((option: any) => option.Id === id))
      .filter(Boolean) as Blocks[]
  } else {
    // Single-select: value should be a single ID, convert to single object
    selectedOptions = value && value.length > 0 ? options.find((option: any) => option.Id === value[0]) : null
  }

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: Blocks) => option.Name || ''}
      onChange={(_, selected) => {
        if (isMultiSelect) {
          const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
          onChange(selectedArr.map(option => option.Id))
        } else {
          // Single selection - selected is a single object or null
          const singleSelected = selected as Blocks | null
          onChange(singleSelected ? [singleSelected.Id] : [])
        }
      }}
      renderInput={params => (
        <TextField 
          {...params} 
          label={label || 'Blocks'} 
          variant='outlined' 
          fullWidth 
          placeholder={!areaId ? 'Select an area first' : 'Select blocks'}
        />
      )}
      isOptionEqualToValue={(option, value) => option.Id === value.Id}
      value={selectedOptions}
      disabled={!areaId}
      noOptionsText={!areaId ? 'Select an area first' : 'No blocks available'}
    />
  )
}
