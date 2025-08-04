'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { Autocomplete, Button, Grid, MenuItem, TextField } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { FieldValues, useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'
import moment from 'moment'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import { countries } from '@core/components/CustomInputs/jsonData'
import axiosInstance from '@/@core/utils/axiosInstance'
import { apiConfigs } from '@/configs/apiConfigs'
import GovernoratesMultiSelect from '@/@core/components/CustomInputs/GovernorateAutoComplete'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  PhoneNumber: z.string().min(8, 'Phone must contain at least 8 character(s)'),
  phoneExt: z
    .any()
    .nullable()
    .transform(val => val || '+965'),
  Street: z.string().optional(),
  Building: z.string().optional(),
  Floor: z.string().optional(),
  HouseNumber: z.string().optional()
})

const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Name: '',
      PhoneNumber: '',
      phoneExt: '+965',
      BlockId: null,
      Governorate: null,
      area: null,
      Street: '',
      Building: '',
      Floor: '',
      HouseNumber: ''
    }
  })
  const [GovernateId, setGovernateId] = useState<number | null>(null)
  const [AreaId, setAreaId] = useState<number | null>(null)
  const [BlockId, setBlockId] = useState<number | null>(null)

  const [BlocksResponse, setBlocksResponse] = useState<any>(null)
  const [areasResponse, setareasResponse] = useState<any>(null)
  useEffect(() => {
    if (initialData) {
      setGovernateId(initialData.country?.id || null)
      setAreaId(initialData.city?.id || null)
    }
  }, [initialData])

  const refetchArea = async (AreaId: any) => {
    axiosInstance
      .get(apiConfigs.routes.areas.ByGovernorate(GovernateId?.toString() || ''))
      .then(response => {
        setareasResponse(response.data)
      })
      .catch(error => {})
  }
  const refetchBlock = async (AreaId: any) => {
    console.log(AreaId)
    axiosInstance
      .get(apiConfigs.routes.Blocks.ByArea(AreaId?.toString() || ''))
      .then(response => {
        setBlocksResponse(response.data)
      })
      .catch(error => {})
  }

  // Reset dependent states when `GovernateId` or `AreaId` changes
  useEffect(() => {
    if (!GovernateId) {
      reset({
        ...watch(),
        BlockId: null,
        area: null
      })
    }
  }, [GovernateId, reset, watch])

  useEffect(() => {
    if (!AreaId) {
      reset({
        ...watch(),
        BlockId: null
      })
    }
  }, [AreaId, reset, watch])

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        contactPhoneExt: countries.find(
          country => country?.countryCallingCode === `+${initialData?.contactPhoneExt?.trim()}`
        ),
        Governorate: initialData.GovernorateId
          ? { id: initialData.GovernorateId.id, name: initialData.GovernorateId.name }
          : null,
        city: initialData.city ? { id: initialData.city.id, name: initialData.city.name } : null,
        area: initialData.area ? { id: initialData.area.id, name: initialData.area.name } : null
      })
    }
  }, [initialData])
  useEffect(() => {
    if (GovernateId) {
      console.log('Refetching cities')
      refetchArea(GovernateId)
    }
  }, [GovernateId])

  // Handle country changes
  const handleCountryChange = (newValue: any) => {
    const newGovernateId = newValue || null

    setGovernateId(newGovernateId) // Update state
    setAreaId(null) // Clear city ID
    reset({
      ...watch(),
      Governorate: newValue,
      BlockId: null,
      area: null
    })

    // Trigger re-fetch for cities and areas
    if (newGovernateId) {
      refetchArea(GovernateId)
    }
  }

  // Handle city changes
  const handleAreaChange = (newValue: any) => {
    const NewAreaId = newValue?.Id || null
    console.log('Selected Governorate ID:', newValue?.Id)
    setAreaId(NewAreaId) // Update state
    setBlockId(null) // Clear city ID
    reset({
      ...watch(),

      BlockId: null,
      area: NewAreaId
    })

    // Trigger re-fetch for cities and areas
    if (NewAreaId) {
      refetchBlock(NewAreaId)
    }
  }

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,

        PhoneNumber: initialData.phone || '',
        Street: initialData.Street || '',
        Building: initialData.Building || '',
        Floor: initialData.Floor || '',
        HouseNumber: initialData.HouseNumber || ''
      })
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    console.log(data)
    try {
      const formattedData = {
        ...data,
        phoneExt:data?.phoneExt?.countryCallingCode
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }
console.log(errors)
  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <Grid container className='flex justify-between pb-2'>
        <h3 className='text-2xl font-semibold'>Create New Product</h3>
        <div className='flex gap-2'>
          <Button variant='outlined' color='secondary' type='button'>
            Discard
          </Button>
          <Button variant='contained' type='submit'>
            Create
          </Button>
        </div>
      </Grid>

      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Product Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Name' label='Customer Name' />
            </Grid>

            <Grid item xs={2}>
              <CustomCountrySelect
                defaultValue={(watch('phoneExt') as any) || null}
                value={(watch('phoneExt') as any) || null}
                options={countries as any}
                control={control}
                label='Phone Ext'
                name='phoneExt'
              />
            </Grid>
            <Grid item xs={4}>
              <CustomTextField control={control} name='PhoneNumber' label='Phone' />
            </Grid>
          </Grid>
        }
      />
      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Product Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <GovernoratesMultiSelect
                onChange={handleCountryChange}
                value={watch('Governorate') || null}
                isMultiSelect={false}
                label='Governorate'
              />
            </Grid>

            <Grid item xs={6}>
              <Autocomplete
                options={areasResponse?.Data || []}
                disabled={!areasResponse?.Data}
                getOptionLabel={(option: any) => option?.Name || ''}
                isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
                renderInput={params => <TextField {...params} variant='outlined' label='Area' />}
                value={watch('area') || null}
                onChange={(_, selected) => {
                  setValue('area', selected)
                  handleAreaChange(selected) // Pass full object
                }}
              />
            </Grid>

            {/* Block Select */}
            <Grid item xs={6}>
              <Autocomplete
                options={BlocksResponse?.Data || []}
                disabled={!BlocksResponse?.Data}
                getOptionLabel={(option: any) => option?.Name || ''}
                isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
                renderInput={params => <TextField {...params} variant='outlined' label='Block' />}
                value={watch('BlockId') || null}
                onChange={(_, selected) => {
                  setValue('BlockId', selected)
                  setBlockId(selected?.Id || null)
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Street' label='street' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Building' label='Building' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Floor' label='Floor (Optional)' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='HouseNumber' label='House Number' />
            </Grid>
          </Grid>
        }
      />
    </form>
  )
}

export default ProvidersForm
