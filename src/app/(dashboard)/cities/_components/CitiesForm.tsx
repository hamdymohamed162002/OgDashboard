'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  name: z.string().min(1, 'Field is required'),
  nameForeign: z.string().min(1, 'Field is required'),
  country: z.object({ id: z.number(), nameForeign: z.string().min(1, 'Field is required') })
})

const CitiesForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const { id } = useParams()
  const { data: countriesResponse } = useSWR(apiConfigs.routes.countries.all, fetcher.get)
  const [selectedCountry, setSelectedCountry] = useState<any>(null)
  const {
    reset,
    handleSubmit,
    control,
    formState: { isLoading },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      country:
        countriesResponse?.data?.data && Array.isArray(countriesResponse.data?.data)
          ? countriesResponse.data?.data.find((country: any) => country.id == initialData?.countryId)
          : null
    }
  })

  useEffect(() => {
    console.log(countriesResponse?.data?.data)
    if (initialData && countriesResponse?.data?.data) {
      const selectedCountryy =
        countriesResponse?.data?.data && Array.isArray(countriesResponse.data?.data)
          ? countriesResponse.data?.data.find((country: any) => country.id == initialData?.countryId)
          : null
          console.log(selectedCountryy)
      setSelectedCountry(selectedCountryy)
      reset({
        ...initialData,
        country: selectedCountryy
      })
    }
  }, [initialData, countriesResponse])

  useEffect(() => {
console.log(selectedCountry)
  }
  , [selectedCountry])
  const submit = (data: any) => {
    onSubmit({ ...data, countryId: data.country.id })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title={id ? 'Update City' : 'Add New City'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name Ar' name='nameForeign' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name En' name='name' />
            </Grid>
            <Grid item xs={6}>
             
            <CustomAutocomplete
                options={countriesResponse?.data?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Country'
                name='country'
                defaultValue={
                  selectedCountry
                }
                value={
                  selectedCountry
                }
                isOptionEqualToValue={(option, value) => option.id === value?.id} // Match option by `id`
              />
            </Grid>

            <Grid item xs={12}>
              <Button type='submit' variant='contained' disabled={isLoading}>
                {id ? 'Save Changes' : 'Add City'}
              </Button>
            </Grid>
          </Grid>
        }
      />
    </form>
  )
}

export default CitiesForm
