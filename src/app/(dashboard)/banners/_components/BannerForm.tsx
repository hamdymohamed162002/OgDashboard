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
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  referance: z.string(),
  contactUsLink: z.string().optional().nullable(),
  service: z.object({ id: z.number(), name: z.string() }).optional(),
  link: z.string().optional(),
  type: z.number().int().default(1).optional(),
  isActive: z.boolean().default(false).optional(),
  imageBase64: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  titleForeign: z.string().optional().nullable(),
  countries:  z.array(
    z.record(z.any())
  )
  // body: z.string().optional().nullable(),
  // bodyForeign: z.string().optional().nullable(),
  // actionTitle: z.string().optional().nullable(),
  // actionTitleForeign: z.string().optional().nullable()
})

type FormData = z.infer<typeof formSchema>

const BannerForm = ({
  initialData,
  onSubmit,
  isLoading
}: {
  initialData?: any
  onSubmit: (data: FieldValues) => void
  isLoading?: boolean
}) => {
  const { control, handleSubmit, reset, setValue, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      imageBase64: '',
      referance: '',
      type: 1,
      isActive: false,
      contactUsLink: '',
      service: { id: 0, name: '' },
      link: '',
      titleForeign: '',
 
      // body: '',
      // bodyForeign: '',
      // actionTitle: '',
      // actionTitleForeign: ''
      countries:[]
    }
  })
  const { data: countriesResponse } = useSWR(apiConfigs.routes.countries.all, fetcher.get)
  const { data: servicesResponse } = useSWR(apiConfigs.routes.services.all, fetcher.get)

  const type = watch('type')

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newType = +e.target.value
    setValue('type', newType)

    if (newType === 1) {
      setValue('contactUsLink', '')
      setValue('service', undefined)
      setValue('link', undefined)
    } else if (newType === 2) {
      setValue('contactUsLink', undefined)
      setValue('service', { id: 0, name: '' })
      setValue('link', undefined)
    } else if (newType === 3) {
      setValue('contactUsLink', undefined)
      setValue('service', undefined)
      setValue('link', '')
    }
  }

  useEffect(() => {
    if (initialData) {
      const initialType = initialData?.type || 1
      reset({
        ...initialData,
        type: initialType,
        contactUsLink: initialType === 3 ? initialData?.referance : '',
        service:
          initialType === 2
            ? servicesResponse?.data?.find((option: any) => option.id === initialData?.referance)
            : undefined,
        link: initialType === 4 ? initialData?.referance : ''
      })
    }
  }, [initialData, reset, servicesResponse])

  const submit = (data: FieldValues) => {
    onSubmit({
      ...data,
      referance: data.type === 1 ? data.contactUsLink : data.type === 2 ? data.service?.id?.toString() : data.link,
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '24px', color: '#fff', fontWeight: '600' }}>
          {!!initialData ? 'Edit Banner' : 'Add Banner'}
        </span>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Grid item xs={3} md={2} style={{ marginLeft: '8px' }}>
            <CustomButton type='submit'>{!!initialData ? 'Edit Banner' : 'Add Banner'}</CustomButton>
          </Grid>
        </span>
      </div>
      <div
        style={{
          boxShadow: '0px 1px 12px #13112042',
       
          padding: '19px 10px',
          borderRadius: '6px'
        }}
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
          <Grid item xs={12}>
            <Radio checked={type === 3} name='type' onChange={handleRadioChange} value={3} />
            Contact Us
            <Radio checked={type === 2} name='type' onChange={handleRadioChange} value={2} />
            Service
            <Radio checked={type === 4} name='type' onChange={handleRadioChange} value={4} />
            External
          </Grid>
          <Grid item xs={12}>
            {type === 1 ? (
              <CustomTextField name='contactUsLink' control={control} fullWidth label='Contact Us Link' />
            ) : type === 2 ? (
              <CustomAutocomplete
                options={servicesResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Service'
                name='service'
              />
            ) : type === 4 ? (
              <CustomTextField name='link' control={control} fullWidth label='External Link' />
            ) : null}
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Title EN' name='title' />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Title AR' name='titleForeign' />
          </Grid>
          {/* <Grid item xs={6}>
            <CustomTextField control={control} label='Body EN' name='body' multiline rows={4} />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Body AR' name='bodyForeign' multiline rows={4} />
          </Grid> */}
          {/* <Grid item xs={6}>
            <CustomTextField control={control} label='Call-to-Action Button Text EN' name='actionTitle' />
          </Grid>
          <Grid item xs={6}>
            <CustomTextField control={control} label='Call-to-Action Button Text AR' name='actionTitleForeign' />
          </Grid> */}
        </Grid>
      </div>
      <CardContentContainer
        title='Banner Image'
        mainContent={<CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />}
      />
    </form>
  )
}

export default BannerForm
