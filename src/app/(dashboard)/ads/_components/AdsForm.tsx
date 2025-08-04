'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomButton from '@/@core/components/mui/Button'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircularProgress, Grid, Radio, Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  service: z.object({ id: z.number(), name: z.string() }).optional(),
  title: z.string().optional().nullable(),
  titleForeign: z.string().optional().nullable(),
  body: z.string().optional().nullable(),
  bodyForeign: z.string().optional().nullable(),
  actionTitle: z.string().optional().nullable(),
  actionTitleForeign: z.string().optional().nullable(),
  imageBase64: z.string().optional().nullable(),
  countries:  z.array(
    z.record(z.any())
  )
})

type FormData = z.infer<typeof formSchema>

const AdsForm = ({
  initialData,
  onSubmit,
  isLoading
}: {
  initialData?: any
  onSubmit: (data: FieldValues) => void
  isLoading?: boolean
}) => {
  const { data: countriesResponse } = useSWR(apiConfigs.routes.countries.all, fetcher.get)
  const { control, handleSubmit, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      service: { id: 0, name: '' },
      countries: []
    }
  })

  const { data: servicesResponse } = useSWR(apiConfigs.routes.services.all, fetcher.get)

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        service: initialData?.referance
          ? servicesResponse?.data?.find((service: any) => service.id === Number(initialData.referance))
          : { id: 0, name: '' }
      })
    }
  }, [initialData])

  const submit = (data: FieldValues) => {
    onSubmit({
      ...data,
      referance: data.service?.id?.toString(),
      type: 2,
      countries: data.countries.map((country:any)=>country.id)
    })
  }

  if (isLoading) {
    return (
      <Stack className='h-full flex justify-center items-center'>
        <CircularProgress />
      </Stack>
    )
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <span
          style={{
            fontSize: '24px',
            color: '#fff',
            fontWeight: '600'
          }}
        >
          {!!initialData ? 'Edit Ad' : 'Add Ad'}
        </span>
        <span
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Grid
            item
            xs={3}
            md={2}
            style={{
              marginLeft: '8px'
            }}
          >
            <CustomButton type='submit'>{!!initialData ? 'Edit Ad' : 'Add Ad'}</CustomButton>
          </Grid>
        </span>
      </div>
      <CardContentContainer
        title=''
        mainContent={
          <>
           <div
      
      >
        <Grid container spacing={2}>
        <Grid item xs={12}>
            <CustomAutocomplete
              options={countriesResponse?.data?.data || []}
              getOptionLabel={(option: any) => option.name}
              control={control}
              label='countries'
              name='countries'
           
              // value={
              //   countriesResponse?.data?.data && Array.isArray(countriesResponse.data?.data)
              //     ? countriesResponse.data?.data.find((country: any) => country.id == initialData?.countryId)
              //     : null
              // }
              // isOptionEqualToValue={(option, value) => option.id === value?.id} // Match option by `id`
              multiple
            />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Title EN' name='title' />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Title AR' name='titleForeign' />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Body EN' name='body' multiline rows={4} />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Body AR' name='bodyForeign' multiline rows={4} />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Call-to-Action Button Text EN' name='actionTitle' />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Call-to-Action Button Text AR' name='actionTitleForeign' />
          </Grid>
          <Grid item xs={6}>
            <CustomAutocomplete
              options={servicesResponse?.data || []}
              getOptionLabel={(option: any) => option.name}
              control={control}
              label='Service'
              name='service'
            />
          </Grid>
        </Grid>
      </div>
          </>
        }
      />
   
      <CardContentContainer
        title='Ad Image'
        mainContent={
          <>
            <CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />
          </>
        }
      />
    </form>
  )
}

export default AdsForm
