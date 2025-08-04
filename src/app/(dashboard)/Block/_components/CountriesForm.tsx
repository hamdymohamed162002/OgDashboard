'use client'

import React, { useEffect, useState } from 'react'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import axiosInstance from '@/@core/utils/axiosInstance'
import { useParams } from 'next/navigation'
import { useForm, FieldValues } from 'react-hook-form'
import { z } from 'zod'
import useSWR from 'swr'
import { apiConfigs } from '@/configs/apiConfigs'
import { fetcher } from '@/@core/utils/clientHelpers'

const formSchema = z.object({
  Name: z.string().min(1, 'Field is required'),
  NameForeign: z.string().min(1, 'Field is required'),
  country: z.object({ Id: z.number(), NameForeign: z.string().min(1, 'Field is required') }),
  city: z.object({ Id: z.number(), NameForeign: z.string().min(1, 'Field is required') }),

})

const AreasForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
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

  const [countryId, setCountryId] = useState<number | null>(null)
  const [citiesResponse, setCitiesResponse] = useState<any>(null)
  const { data: countriesResponse } = useSWR(apiConfigs.routes.Governorates.all, fetcher.get)
  // Fetch cities based on countryId
  const refetchCities = async (countryId: number) => {
    try {
      const response = await axiosInstance.get(apiConfigs.routes.areas.ByGovernorate(countryId.toString()))
      setCitiesResponse(response.data)
    } catch (error) {
      console.error('Error fetching cities:', error)
    }
  }

  // Initialize form state with initial data
  useEffect(() => {
    if (initialData) {
      reset(initialData)
      setCountryId(initialData.country?.Id || null)
      if (initialData.country?.Id) {
        refetchCities(initialData.country.Id)
      }
    }
  }, [initialData, reset])

  // Watch country changes and refetch cities
  useEffect(() => {
    if (countryId) {
      refetchCities(countryId)
    } else {
      setCitiesResponse(null)
      setValue('city', null)
    }
  }, [countryId, setValue])

  // Handle country selection changes
  const handleCountryChange = (newValue: any) => {
    const newCountryId = newValue?.Id || null
    setCountryId(newCountryId)
    setValue('country', newValue)
    setValue('city', null) // Clear city when country changes
    if (newCountryId) {
      refetchCities(newCountryId)
    }
  }

  // Handle city selection changes
  const handleCityChange = (newValue: any) => {
    setValue('city', newValue)
  }

  const submit = (data: any) => {
    const formatedData={
      ...data,

      AreaId: data.city?.Id
    }
    console.log('formatedData', data)
    formatedData.GovernorateId = data.country?.Id
    onSubmit(formatedData)
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-2" autoComplete="off">
      <CardContentContainer
        title={id ? 'Update Area' : 'Add New Area'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Name Ar" name="NameForeign" />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label="Name En" name="Name" />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={countriesResponse?.Data || []}
                getOptionLabel={(option: any) => option.Name}
                control={control}
                label="Governorate"
                name="country"
                value={watch('country') || null}
                handleChange={handleCountryChange}
                isOptionEqualToValue={(option, value) => option.Id === value?.Id}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={citiesResponse?.Data || []}
                getOptionLabel={(option: any) => option.Name}
                control={control}
                label="Area"
                name="city"
                value={watch('city') || null}
                handleChange={handleCityChange}
                isOptionEqualToValue={(option, value) => option.Id === value?.Id}
                disabled={!countryId}
              />
            </Grid>

            <Grid item xs={12}>
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                {id ? 'Save Changes' : 'Add Area'}
              </Button>
            </Grid>
          </Grid>
        }
      />
    </form>
  )
}

export default AreasForm
