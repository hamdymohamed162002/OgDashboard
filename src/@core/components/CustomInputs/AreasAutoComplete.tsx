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
  value?: (string | number)[]
  onChange: (selectedIds: (string | number)[]) => void
  label?: string
  isMultiSelect?: boolean
  governorateId?: string | number | null
  disabled?: boolean
}

export default function AreasMultiSelect({
  value = [],
  onChange,
  label = 'Areas',
  isMultiSelect = true,
  governorateId,
  disabled = false
}: Props) {
  const { data: areasResponse, error } = useSWR(
    governorateId ? apiConfigs.routes.areas.ByGovernorate(governorateId.toString()) : apiConfigs.routes.areas.all,
    url => fetcher.get(url)
  )

  const options = areasResponse?.Data || []
  
  // Handle both single and multi-select modes
  let selectedOptions: areas[] | areas | null = null
  
  if (isMultiSelect) {
    // Multi-select: value should be an array of IDs, convert to array of objects
    selectedOptions = value
      ?.map(id => options.find((option: any) => option.Id === id))
      .filter(Boolean) as areas[]
  } else {
    // Single-select: value should be a single ID, convert to single object
    selectedOptions = value && value.length > 0 ? options.find((option: any) => option.Id === value[0]) : null
  }

  return (
    <Autocomplete
      multiple={isMultiSelect}
      options={options}
      getOptionLabel={(option: areas) => option.Name || ''}
      onChange={(_, selected) => {
        if (isMultiSelect) {
          const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
          onChange(selectedArr.map(option => option.Id))
        } else {
          const singleSelected = selected as areas | null
          onChange(singleSelected ? [singleSelected.Id] : [])
        }
      }}
      renderInput={params => (
        <TextField 
          {...params} 
          label={label || 'Areas'} 
          variant='outlined' 
          fullWidth 
          placeholder='Select Areas'
          disabled={disabled}
        />
      )}
      isOptionEqualToValue={(option, value) => option.Id === value.Id}
      value={selectedOptions}
      noOptionsText='No areas available'
      disabled={disabled}
    />
  )
}
