'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomCheckboxField from '@/@core/components/CustomInputs/CustomCheckbox'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomTimePicker from '@/@core/components/CustomInputs/CustomTimePicker'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { Address } from '@/components/Addresses'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import moment from 'moment'
import { countries } from "@core/components/CustomInputs/jsonData";
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import { useSession } from 'next-auth/react'
const formSchema = z.object({
  firstName: z.string().min(3, 'Field is required').max(50),
  lastName: z.string().min(3, 'Field is required').max(50),
  email: z.string().email(),
  phone: z.string().min(8, 'Phone must contain at least 8 character(s)').max(10),

    phoneExt:  z
    .record(z.any()),
  password: z.string().min(8, 'Password must be at least 8 characters long').nullable(),
  isPhoneVerified: z.boolean().default(false),
  isEmailVerified: z.boolean().default(false),
  startTime: z.string().min(1, 'Field is required'),
  endTime: z.string().min(1, 'Field is required'),
  services: z.array(
    z.object({
      id: z.number(),
      name: z.string().min(1, 'Field is required')
    })
  ),

  sunday: z.boolean().default(false),
  monday: z.boolean().default(false),
  tuesday: z.boolean().default(false),
  wednesday: z.boolean().default(false),
  thursday: z.boolean().default(false),
  friday: z.boolean().default(false),
  saturday: z.boolean().default(false)
})

type formType = z.infer<typeof formSchema>

const ProvidersForm = ({
  initialData,
  onSubmit
}: {
  initialData?: formType & { servicesIds: number[] }
  onSubmit: (data: FieldValues) => void
}) => {
  const router = useRouter()
  const { id } = useParams()
  const { data: servicesResponse } = useSWR(apiConfigs.routes.services.list, fetcher.get)

  const [addresses, setAddresses] = useState<Address[] | undefined>([])

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      phoneExt:{} as any,
      password: null,
      isEmailVerified: false,
      isPhoneVerified: false,
      services:initialData? servicesResponse?.data?.filter((service: any) =>
        initialData?.servicesIds?.includes(service?.id)
      ):[],
      startTime: '',
      endTime: '',
      sunday: false,
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false
    }
  })

  const {data:session}=useSession()
  useEffect(() => {
    if (initialData) {
    const selectedServices = servicesResponse?.data?.filter((service: any) =>
    initialData?.servicesIds?.includes(service?.id)
  )


      reset({
        ...initialData,

        startTime: moment.utc(initialData?.startTime).toISOString(),
        endTime: moment.utc(initialData?.endTime).toISOString(),
        password: null,
        phoneExt: countries.find((country) => country?.countryCallingCode ===`${initialData?.phoneExt?.trim()}`),
        services: selectedServices

      })
    }
  }, [initialData, servicesResponse, reset])

  const submit = (data: any) => {

    try {
      const formattedData = {
        ...data,
        role: 3,
        servicesIds: data.services.map((item: any) => item.id),
        startTime: moment(data.startTime).toISOString(),
        endTime: moment(data.endTime).toISOString(),
        phoneExt: '+965',
        companyId:session?.user?.companyId
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting dates:', error)
      alert('There was an issue formatting the dates. Please check your inputs.')
    }
  }

  return (
    <CardContentContainer
      title='Provider'
      mainContent={
        <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='firstName' label='First Name' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='lastName' label='Last Name' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='email' label='Email' />
            </Grid>
            <Grid item xs={2}>
            <CustomCountrySelect
                options={countries as any}
                control={control}
                label="phone Ext"
                name="phoneExt"
                defaultValue={watch('phoneExt') as any || null}
         />
            </Grid>
            <Grid item xs={4}>
              <CustomTextField control={control} name='phone' label='Phone' />
            </Grid>
            {!id && (
              <Grid item xs={6}>
                <CustomTextField control={control} name='password' label='Password' />
              </Grid>
            )}
            <Grid item xs={6}>
              <CustomAutocomplete
                options={servicesResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                name='services'
                label='Services'
                notUniqe
                value={watch('services')}
                defaultValue={initialData?.services}
                multiple
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTimePicker control={control} name='startTime' label='Start Time' />
            </Grid>
            <Grid item xs={6}>
              <CustomTimePicker control={control} name='endTime' label='End Time' />
            </Grid>
            <Grid item xs={3}>
              <CustomCheckboxField control={control} name='isPhoneVerified' label='Phone Verified' />
            </Grid>
            <Grid item xs={3}>
              <CustomCheckboxField control={control} name='isEmailVerified' label='Email Verified' />
            </Grid>
            <Grid item xs={12}>
              Working Days
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='sunday' label='Sunday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='monday' label='Monday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='tuesday' label='Tuesday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='wednesday' label='Wednesday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='thursday' label='Thursday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='friday' label='Friday' />
            </Grid>
            <Grid item xs={1.7}>
              <CustomCheckboxField control={control} name='saturday' label='Saturday' />
            </Grid>
          </Grid>
          <Grid container spacing={2} className='mt-2'>
            <Grid item>
              <Button variant='contained' type='submit'>
                {id ? 'Save Changes' : 'Add Provider'}
              </Button>
            </Grid>
          </Grid>
        </form>
      }
    />
  )
}

export default ProvidersForm
