'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { Autocomplete, Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material'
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
import { useRouter } from 'next/navigation'

const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  PhoneNumber: z
    .string()
    .min(8, 'Phone must contain at least 8 character(s)')
    .max(20, 'Phone number cannot exceed 20 characters'),
  phoneExt: z.any().default(null), // Accept country object from CustomCountrySelect
  Street: z.string().optional(),
  Building: z.string().optional(),
  Floor: z.string().optional(),
  HouseNumber: z.string().optional()
})

const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]

const UserForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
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
      phoneExt: null,
      BlockId: null,
      Governorate: [],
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

  const refetchArea = async (governorateId: any) => {
    if (!governorateId) return

    try {
      const response = await axiosInstance.get(apiConfigs.routes.areas.ByGovernorate(governorateId.toString()))
      setareasResponse(response.data)
    } catch (error) {
      console.error('Error fetching areas:', error)
    }
  }

  const refetchBlock = async (areaId: any) => {
    if (!areaId) return

    try {
      const response = await axiosInstance.get(apiConfigs.routes.Blocks.ByArea(areaId.toString()))
      setBlocksResponse(response.data)
    } catch (error) {
      console.error('Error fetching blocks:', error)
    }
  }

  // Initialize form with API data
  useEffect(() => {
    if (initialData) {
      console.log('Initial data received:', initialData)

      // Find the country object for phone extension
      const phoneExtCountry = countries.find(
        country => country?.countryCallingCode === `+${initialData?.PhoneExt || '965'}`
      )

        reset({
        Name: initialData?.Name || '',
        PhoneNumber: initialData?.PhoneNumber || '',
        phoneExt: initialData?.PhoneExt || '+965', // 👈 string only
        Governorate: initialData?.Governorate ? [initialData.Governorate.Id] : [],
        area: initialData?.Area ? null : null,
        BlockId: initialData?.Block ? null : null,
        Street: initialData?.Street || '',
        Building: initialData?.Building || '',
        Floor: initialData?.Floor || '',
        HouseNumber: initialData?.HouseNumber || ''
      })
      // Set governorate ID for API calls
      if (initialData?.Governorate?.Id) {
        setGovernateId(initialData.Governorate.Id)
        refetchArea(initialData.Governorate.Id)
      }

      // Set area ID for API calls
      if (initialData?.Area?.Id) {
        setAreaId(initialData.Area.Id)
        refetchBlock(initialData.Area.Id)
      }

      // Set block ID for API calls
      if (initialData?.Block?.Id) {
        setBlockId(initialData.Block.Id)
      }
    }
  }, [initialData, reset, setValue])

  // Reset dependent states when `GovernateId` changes
  useEffect(() => {
    if (!GovernateId) {
      setValue('area', null)
      setValue('BlockId', null)
      setAreaId(null)
      setBlockId(null)
      setareasResponse(null)
      setBlocksResponse(null)
    }
  }, [GovernateId, setValue])

  // Reset dependent states when `AreaId` changes
  useEffect(() => {
    if (!AreaId) {
      setValue('BlockId', null)
      setBlockId(null)
      setBlocksResponse(null)
    }
  }, [AreaId, setValue])

  // Fetch areas when governorate changes
  useEffect(() => {
    if (GovernateId) {
      refetchArea(GovernateId)
    }
  }, [GovernateId])

  // Handle governorate changes
  const handleCountryChange = (newValue: any) => {
    const newGovernateId = newValue?.[0] || null

    setGovernateId(newGovernateId)
    setAreaId(null)
    setBlockId(null)

    setValue('Governorate', newValue)
    setValue('area', null)
    setValue('BlockId', null)

    // Clear dependent data
    setareasResponse(null)
    setBlocksResponse(null)

    // Fetch new areas
    if (newGovernateId) {
      refetchArea(newGovernateId)
    }
  }

  // Handle area changes
  const handleAreaChange = (newValue: any) => {
    const newAreaId = newValue?.Id || null

    setAreaId(newAreaId)
    setBlockId(null)

    setValue('area', newValue)
    setValue('BlockId', null)

    // Clear blocks
    setBlocksResponse(null)

    // Fetch new blocks
    if (newAreaId) {
      refetchBlock(newAreaId)
    }
  }

  const submit = (data: any) => {
    console.log('Form data:', data)
    try {
      const formattedData = {
        ...data,
        PhoneExt: '+965',
        GovernorateId:GovernateId,
        AreaId:AreaId,
        BlockId:BlockId
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  const router = useRouter()

  return (
    <>
      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-search-bar :global(.MuiInputBase-root) {
            height: 32px !important;
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputLabel-root) {
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputBase-input) {
            font-size: 0.75rem !important;
            padding: 6px 8px !important;
          }
        }


      `}</style>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex flex-col md:flex-row justify-between items-start md:items-center pb-6 gap-3'>
          <h3 className='text-xl md:text-2xl font-semibold text-[#303336]'>
            {initialData ? `Customer ID #${initialData?.Id || ''}` : 'Create New Customer'}
          </h3>
          <div className='flex gap-3 flex-wrap'>
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              size='small'
              onClick={() => {
                reset()
                router.push('/customers')
              }}
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              Discard
            </Button>
            <Button
              variant='contained'
              type='submit'
              size='small'
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              {initialData ? 'Save' : 'Create'}
            </Button>
          </div>
        </Grid>

        <CardContentContainer
          title='Customer Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Customer Information
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={4}>
              {/* All fields in one row with exact Figma proportions */}
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='Name' label='Customer Name' />
              </Grid>
              <Grid item xs={12} md={3}>
              <Autocomplete
                  options={countries as any}
                 value={  {
    name: 'Kuwait',
    flags: {
      png: 'https://flagcdn.com/w320/kw.png',
      svg: 'https://flagcdn.com/kw.svg',
    },
    countryCallingCode: '+965',
  }}
                  disabled
                  getOptionLabel={(option: any) => `${option.countryCallingCode} - ${option.name}`}

                  renderOption={(props, option: any) => (
                    <Box component='li' {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <img
                        src={option.flags.png}
                        alt={`${option.name} flag`}
                        style={{ width: 20, height: 15, borderRadius: '2px' }}
                      />
                      <Typography>{option.name}</Typography>
                    </Box>
                  )}
                  renderInput={params => <TextField {...params} label={'Phone Ext'}  fullWidth />}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField control={control} name='PhoneNumber' label='Phone Number' />
              </Grid>
            </Grid>
          }
        />

        <CardContentContainer
          title='Location Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Location Information
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={4}>
              {/* Governorate - Full width */}
              <Grid item xs={12}>
                <GovernoratesMultiSelect
                  onChange={handleCountryChange}
                  value={watch('Governorate') || null}
                  isMultiSelect={false}
                  label='Governorate'
                />
              </Grid>

              {/* Left Column */}
              <Grid item xs={12} md={6}>
                <Grid container spacing={4} direction='column'>
                  <Grid item>
                    <Autocomplete
                      options={areasResponse?.Data || []}
                      disabled={!areasResponse?.Data || areasResponse?.Data?.length === 0}
                      getOptionLabel={(option: any) => option?.Name || ''}
                      isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
                      renderInput={params => <TextField {...params} variant='outlined' label='Area' />}
                      value={initialData?.Area || watch('area') || null}
                      onChange={(_, selected) => {
                        setValue('area', selected)
                        handleAreaChange(selected)
                      }}
                    />
                  </Grid>
                  <Grid item>
                    <CustomTextField control={control} name='Street' label='Street' />
                  </Grid>
                  <Grid item>
                    <CustomTextField control={control} name='Floor' label='Floor (Optional)' />
                  </Grid>
                </Grid>
              </Grid>

              {/* Right Column */}
              <Grid item xs={12} md={6}>
                <Grid container spacing={4} direction='column'>
                  <Grid item>
                    <Autocomplete
                      options={BlocksResponse?.Data || []}
                      disabled={!BlocksResponse?.Data || BlocksResponse?.Data?.length === 0}
                      getOptionLabel={(option: any) => option?.Name || ''}
                      isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
                      renderInput={params => <TextField {...params} variant='outlined' label='Block' />}
                      value={initialData?.Block || watch('BlockId') || null}
                      onChange={(_, selected) => {
                        setValue('BlockId', selected)
                        setBlockId(selected?.Id || null)
                      }}
                    />
                  </Grid>
                  <Grid item>
                    <CustomTextField control={control} name='Building' label='Building' />
                  </Grid>
                  <Grid item>
                    <CustomTextField control={control} name='HouseNumber' label='House Number' />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          }
        />
      </form>
    </>
  )
}

export default UserForm
