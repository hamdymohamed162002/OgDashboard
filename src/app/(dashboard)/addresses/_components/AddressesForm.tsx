'use client'

import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import axiosInstance from '@/@core/utils/axiosInstance'
import { useParams } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { useForm, FieldValues, useWatch } from 'react-hook-form'
import useSWR, { mutate } from 'swr'
import { z } from 'zod'
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import { countries } from "@core/components/CustomInputs/jsonData";
const formSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  apartmentNumber: z.string().min(1, 'Apartment Number is required'),
  floor: z.string().min(1, 'Floor is required'),
  street: z.string().min(1, 'Street is required'),

  buildingNumber: z.string().min(1, 'Building Number is required'),
  additionalInfo: z.string().min(1, 'Additional Info is required'),
  contactName: z.string().min(1, 'Contact Name is required'),
  contactPhone: z.string().min(8, 'Contact Phone must be at least 8 characters long'),
  tract: z.string().min(1, 'Block Number is required'),
  country: z.object({ id: z.number(), name: z.string() }).optional(),
  city: z.object({ id: z.number(), name: z.string() }).optional(),
  area: z.object({ id: z.number(), name: z.string() }).optional(),
  isPrimary: z.boolean().default(false)
})

const AddressesForm = ({
  initialData,
  onSubmit,
  userId,
  loading
}: {
  initialData?: any
  onSubmit: (data: FieldValues) => void
  userId?: number
  loading?: boolean
}) => {
  const { id } = useParams()

  const {
    reset,
    handleSubmit,
    control,
    formState: { isSubmitting },
    watch,
    setValue
  } = useForm({
    resolver: zodResolver(formSchema)
  })

  const [countryId, setCountryId] = useState<number | null>( null)
  const [cityId, setCityId] = useState<number | null>( null)
  const [citiesResponse,setcitiesResponse] = useState<any>(null)
  const [areasResponse,setareasResponse] = useState<any>(null)

  useEffect(() => {
    if (initialData) {
      setCountryId(initialData.country?.id || null)
      setCityId(initialData.city?.id || null)
    }
  }
, [initialData])

  const { data: countriesResponse } = useSWR(apiConfigs.routes.countries.all, fetcher.get)
  
  const refetchCities = async (countryId:any) => {
    axiosInstance.get(apiConfigs.routes.cities.all(countryId)).then((response) => {
    setcitiesResponse(response.data)
  }).catch((error) => {})
  }
  const refetchArea = async (cityId:any) => {
    axiosInstance.get(apiConfigs.routes.areas.all(countryId?.toString() || '', cityId?.toString() || '')).then((response) => {
    setareasResponse(response.data)
  }).catch((error) => {})
  }

  // Reset dependent states when `countryId` or `cityId` changes
  useEffect(() => {
    if (!countryId) {
      reset({
        ...watch(),
        city: null,
        area: null
      })
    }
  }, [countryId, reset, watch])

  useEffect(() => {
    if (!cityId) {
      reset({
        ...watch(),
        area: null
      })
    }
  }, [cityId, reset, watch])

  useEffect(() => {
    if (initialData) {
   
  
      
      reset({
        ...initialData,
        contactPhoneExt: countries.find((country) => country.countryCallingCode ===`+${initialData.contactPhoneExt.trim()}`)
        ,
        country: initialData.country
          ? { id: initialData.country.id, name: initialData.country.name }
          : null,
        city: initialData.city
          ? { id: initialData.city.id, name: initialData.city.name }
          : null,
        area: initialData.area
          ? { id: initialData.area.id, name: initialData.area.name }
          : null
      })
    }
  }, [initialData])
  useEffect(() => {
    if (countryId) {
      console.log('Refetching cities')
      refetchCities(countryId)
    }
  }, [countryId])

  // Handle country changes
  const handleCountryChange = ( newValue: any) => {
    const newCountryId = newValue?.id || null
    console.log('Country changed', newCountryId)
    setCountryId(newCountryId) // Update state
    setCityId(null) // Clear city ID
    reset({
      ...watch(),
      country: newValue,
      city: null,
      area: null
    })

    // Trigger re-fetch for cities and areas
    if (newCountryId) {
      refetchCities(countryId)
  
    }
  }

  // Handle city changes
  const handleCityChange = ( newValue:any) => {
    const newCityId = newValue?.id || null
    setCityId(newCityId) // Update city state
    reset({
      ...watch(),
      city: newValue,
      area: null
    })

    if (newCityId) {
      refetchArea(newCityId)
    }
  }

  const submit = (data: any) => {
    onSubmit({
      ...data,
      countryId: data.country?.id,
      cityId: data.city?.id,
      areaId: data.area?.id,
      customerId: userId || undefined
    })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-2" autoComplete="off">
      <CardContentContainer
        title={id ? 'Update Address' : 'Add New Address'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Address" name="address" />
            </Grid>
            <Grid item xs={3}>
              <CustomTextField control={control} label="Apartment Number" name="apartmentNumber" />
            </Grid>
            <Grid item xs={3}>
              <CustomTextField control={control} label="Floor" name="floor" />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Street" name="street" />
            </Grid>
            <Grid item xs={3}>
              <CustomTextField control={control} label="Block Number" name="tract" />
            </Grid>
            <Grid item xs={3}>
              <CustomTextField control={control} label="Building Number" name="buildingNumber" />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Additional Info" name="additionalInfo" />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Contact Name" name="contactName" />
            </Grid>
            <Grid item xs={2}>
            <CustomCountrySelect
                options={countries}
                control={control}
                label="contactPhoneExt"
                name="contactPhoneExt"
                value={watch('contactPhoneExt') || null}
         />
            </Grid>
            <Grid item xs={4}>
              <CustomTextField control={control} label="Contact Phone" name="contactPhone" />
            </Grid>
           

            <Grid item xs={6}>
              <CustomAutocomplete
                options={countriesResponse?.data?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label="Country"
                name="country"
                value={watch('country') || null}
                handleChange={   handleCountryChange}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
              />
            </Grid>

            <Grid item xs={6}>
              <CustomAutocomplete
                options={citiesResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label="City"
                name="city"
                value={watch('city') || null}
                handleChange={handleCityChange}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
                disabled={!countryId }
              />
            </Grid>

            <Grid item xs={6}>
              <CustomAutocomplete
                options={areasResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label="Area"
                name="area"
                value={watch('area') || null}
                onChange={(event, newValue) => {
                  reset({
                    ...watch(),
                    area: newValue
                  })
                }}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
                disabled={!cityId }
              />
            </Grid>

            <Grid item xs={12}>
              <Button  type="submit" variant="contained" disabled={loading}>
          
          {
            loading ? 'Loading...' : id ? 'Update Address' : 'Add Address'
          }
              </Button>
            </Grid>
          </Grid>
        }
      />
      {
        initialData && (
          <iframe
          src={`https://www.google.com/maps?q=${initialData?.latitude},${initialData?.longitude}&hl=es;z=14&output=embed`}
          
          height="450"
          style={{ border: 0,width:"100%" }}
        
          loading="lazy">
        
        </iframe>
        )
      }
  
    </form>
  )
}

export default AddressesForm
