'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomCheckboxField from '@/@core/components/CustomInputs/CustomCheckbox'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomButton from '@/@core/components/mui/Button'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircularProgress, FormControlLabel, FormGroup, Grid, Radio, Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z
  .object({
    referance: z.string(),
    category: z.object({ id: z.number(), name: z.string() }).optional(),
    service: z.object({ id: z.number(), name: z.string() }).optional(),
    link: z.string().optional(),
    type: z.number().int().default(3).optional(),
    isActive: z.boolean().default(false).optional(),
    imageBase64: z.string().optional().nullable(),
    title: z.string().min(1, 'Field is required'),
    body: z.string().optional(),
    allUsers: z.boolean().default(false),
    loggedInUsers: z.boolean().default(false),
    guestUsers: z.boolean().default(false),
  })
  .refine(
    (data) => {
  if (data.type === 3) {
        return data.link && data.link.trim() !== ''; // Link must be provided for type 3
      }
      return true;
    },
    {
      message: 'This field is required.',
      path: ['referance'], // Default error path; will be overridden dynamically
    }
  )
  .superRefine((data, ctx) => {
  if (data.type === 3 && (!data.link || data.link.trim() === '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Link is required ',
        path: ['link'], // Attach the error to `link`
      });
    }
  });


type FormData = z.infer<typeof formSchema>

const NotificationsForm = ({
  initialData,
  onSubmit,
  isLoading
}: {
  initialData?: any
  onSubmit: (data: FieldValues) => void
  isLoading?: boolean
}) => {
  const { control, handleSubmit, reset, register, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      imageBase64: '',
      referance: '',
      type: 1,
      isActive: false,
   
      link: '',
      loggedInUsers: false,
      guestUsers: false,
      allUsers: false,
      body: '',
      title: ''
    }
  })
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.categories.all, fetcher.get)
  const { data: servicesResponse } = useSWR(apiConfigs.routes.services.all, fetcher.get)

  const [type, setType] = useState(1)

  const onChangeRadio = (e: any) => {
    register('type').onChange({
      target: {
        name: 'type',
        value: +e.target.value
      }
    })

    const newType = +e.target.value
    setType(newType)

  
     if (newType === 3) {
      reset({
        ...watch(),
        category: undefined,
        service: undefined,
        link: ''
      })
    }
  }

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        category:
          initialData?.type === 1
            ? categoriesResponse?.data?.find((option: any) => option.id == initialData?.referance)
            : undefined,
        service:
          initialData?.type === 2
            ? servicesResponse?.data?.find((option: any) => option.id == initialData?.referance)
            : undefined,
        link: initialData?.type === 3 ? initialData?.referance : undefined
      })
      setType(initialData?.type || 2)
    }
  }, [initialData])

  const submit = (data: FieldValues) => {
    onSubmit({
      ...data,
      referance:
        data.type === 1 ? data.category?.id?.toString() : data.type === 2 ? data.service?.id?.toString() : data.link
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
          Add Notification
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
            <CustomButton type='submit'>Add Notification</CustomButton>
          </Grid>
        </span>
      </div>
      <div
        style={{
          boxShadow: '0px 1px 12px #13112042',
          backgroundColor: '#312d4b',
          padding: '19px 10px',
          borderRadius: '6px'
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12}>
      
            <Radio checked={type === 3} name='type' onChange={onChangeRadio} value={3} />
            External
          </Grid>
          <Grid item xs={12}>
          <CustomTextField name='link' control={control} fullWidth label='External Link' />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField name='title' control={control} fullWidth label='Title' />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField name='body' control={control} fullWidth label='Body' multiline rows={5} />
          </Grid>
          <Grid item xs={12}>
            <FormGroup sx={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row', px: 2 }}>
              <FormControlLabel
                control={<CustomCheckboxField name='allUsers' control={control} label='All Users' />}
                disabled={watch('loggedInUsers') || watch('guestUsers')}
                label=''
              />
              <FormControlLabel
                control={<CustomCheckboxField name='loggedInUsers' control={control} label='Logged Users' />}
                disabled={watch('allUsers') || watch('guestUsers')}
                label=''
              />
              <FormControlLabel
                control={<CustomCheckboxField name='guestUsers' control={control} label='Guest Users' />}
                disabled={watch('allUsers') || watch('loggedInUsers')}
                label=''
              />
            </FormGroup>
          </Grid>
        </Grid>
      </div>
      <CardContentContainer
        title='Notification Image'
        mainContent={
          <>
            <CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />
          </>
        }
      />
    </form>
  )
}

export default NotificationsForm
