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
import { useRouter } from 'next/navigation'

const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  PhoneNumber: z.string().min(8, 'Phone must contain at least 8 character(s)').max(20, 'Phone number cannot exceed 20 characters'),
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
    if (!governorateId) return;
    
    try {
      const response = await axiosInstance.get(apiConfigs.routes.areas.ByGovernorate(governorateId.toString()));
      setareasResponse(response.data);
    } catch (error) {
      console.error('Error fetching areas:', error);
    }
  }

  const refetchBlock = async (areaId: any) => {
    if (!areaId) return;
    
    try {
      const response = await axiosInstance.get(apiConfigs.routes.Blocks.ByArea(areaId.toString()));
      setBlocksResponse(response.data);
    } catch (error) {
      console.error('Error fetching blocks:', error);
    }
  }

  // Initialize form with API data
  useEffect(() => {
    if (initialData) {
      console.log('Initial data received:', initialData);
      
      // Find the country object for phone extension
      const phoneExtCountry = countries.find(
        country => country?.countryCallingCode === `+${initialData?.PhoneExt || '965'}`
      );

      // Set the state variables first
      const governorateId = initialData?.GovernorateId || initialData?.Governorate?.Id;
      const areaId = initialData?.AreaId || initialData?.Area?.Id;
      const blockId = initialData?.BlockId || initialData?.Block?.Id;

      setGovernateId(governorateId);
      setAreaId(areaId);
      setBlockId(blockId);

      // Reset form with proper data structure
      reset({
        Name: initialData?.Name || '',
        PhoneNumber: initialData?.PhoneNumber || '',
        phoneExt: phoneExtCountry || countries.find(c => c?.countryCallingCode === '+965'), // Default to Kuwait
        Governorate: initialData?.Governorate ? [initialData.Governorate.Id] : [],
        area: initialData?.Area ? {
          Id: initialData.Area.Id,
          Name: initialData.Area.Name
        } : null,
        BlockId: initialData?.Block ? {
          Id: initialData.Block.Id,
          Name: initialData.Block.Name
        } : null,
        Street: initialData?.Street || '',
        Building: initialData?.Building || '',
        Floor: initialData?.Floor || '',
        HouseNumber: initialData?.HouseNumber || ''
      });

      // Fetch dependent data
      if (governorateId) {
        refetchArea(governorateId);
      }
      if (areaId) {
        refetchBlock(areaId);
      }
    }
  }, [initialData, reset]);

  // Reset dependent states when `GovernateId` changes
  useEffect(() => {
    if (!GovernateId) {
      setValue('area', null);
      setValue('BlockId', null);
      setAreaId(null);
      setBlockId(null);
      setareasResponse(null);
      setBlocksResponse(null);
    }
  }, [GovernateId, setValue]);

  // Reset dependent states when `AreaId` changes
  useEffect(() => {
    if (!AreaId) {
      setValue('BlockId', null);
      setBlockId(null);
      setBlocksResponse(null);
    }
  }, [AreaId, setValue]);

  // Fetch areas when governorate changes
  useEffect(() => {
    if (GovernateId) {
      refetchArea(GovernateId);
    }
  }, [GovernateId]);

  // Handle governorate changes
  const handleCountryChange = (newValue: any) => {
    const newGovernateId = newValue?.[0] || null;

    setGovernateId(newGovernateId);
    setAreaId(null);
    setBlockId(null);
    
    setValue('Governorate', newValue);
    setValue('area', null);
    setValue('BlockId', null);

    // Clear dependent data
    setareasResponse(null);
    setBlocksResponse(null);

    // Fetch new areas
    if (newGovernateId) {
      refetchArea(newGovernateId);
    }
  }

  // Handle area changes
  const handleAreaChange = (newValue: any) => {
    const newAreaId = newValue?.Id || null;
    
    setAreaId(newAreaId);
    setBlockId(null);
    
    setValue('area', newValue);
    setValue('BlockId', null);

    // Clear blocks
    setBlocksResponse(null);

    // Fetch new blocks
    if (newAreaId) {
      refetchBlock(newAreaId);
    }
  }

  const submit = (data: any) => {
    console.log('Form data:', data);
    try {
      const formattedData = {
        ...data,
        phoneExt: data?.phoneExt?.countryCallingCode || data?.phoneExt
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  const router = useRouter()
  
  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-6' autoComplete='off'>
      <Grid container className='flex justify-between items-center pb-6'>
        <h3 className='text-2xl font-semibold text-[#303336]'>Customer ID #{initialData?.Id || ''}</h3>
        <div className='flex gap-3'>
          <Button 
            variant='outlined' 
            color='secondary' 
            type='button' 
            size='large'
            onClick={() => {
              reset()
              router.push('/customers')
            }}
          >
            Discard
          </Button>
          {/* <Button variant='contained' type='submit' size='large'>
            Save
          </Button> */}
        </div>
      </Grid>

      <div className='bg-white border border-gray-200 rounded-lg p-6'>
        <div className='mb-6'>
          <h3 className='text-lg font-medium text-[#303336] mb-4'>Customer Information</h3>
          <Grid container spacing={4}>
            {/* All fields in one row with exact Figma proportions */}
            <Grid item xs={6}>
              <CustomTextField control={control} name='Name' label='Customer Name' />
            </Grid>
            <Grid item xs={3}>
              <CustomCountrySelect
                defaultValue={watch('phoneExt') || null}
                value={watch('phoneExt') || null}
                options={countries as any}
                control={control}
                label='Country code'
                name='phoneExt'
              />
            </Grid>
            <Grid item xs={3}>
              <CustomTextField control={control} name='PhoneNumber' label='Phone Number' />
            </Grid>
          </Grid>
        </div>
      </div>
      
      <div className='bg-white border border-gray-200 rounded-lg p-6'>
        <div className='mb-6'>
          <h3 className='text-lg font-medium text-[#303336] mb-4'>Location</h3>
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
            <Grid item xs={6}>
              <Grid container spacing={4} direction="column">
                <Grid item>
                  <CustomTextField control={control} name='Street' label='Street' />
                </Grid>
                <Grid item>
                  <CustomTextField control={control} name='Floor' label='Floor (Optional)' />
                </Grid>
                <Grid item>
                  <Autocomplete
                    options={BlocksResponse?.Data || []}
                    disabled={!BlocksResponse?.Data || BlocksResponse?.Data?.length === 0}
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
              </Grid>
            </Grid>

            {/* Right Column */}
            <Grid item xs={6}>
              <Grid container spacing={4} direction="column">
                <Grid item>
                  <Autocomplete
                    options={areasResponse?.Data || []}
                    disabled={!areasResponse?.Data || areasResponse?.Data?.length === 0}
                    getOptionLabel={(option: any) => option?.Name || ''}
                    isOptionEqualToValue={(option, value) => option?.Id === value?.Id}
                    renderInput={params => <TextField {...params} variant='outlined' label='Area' />}
                    value={watch('area') || null}
                    onChange={(_, selected) => {
                      setValue('area', selected)
                      handleAreaChange(selected)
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
        </div>
      </div>
    </form>
  )
}

export default ProvidersForm