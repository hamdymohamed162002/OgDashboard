'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import { countries } from "@core/components/CustomInputs/jsonData";
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'

// Dynamic schema
const getFormSchema = (isEditMode: boolean) =>
  z.object({
    firstName: z.string().min(1).max(50),
    lastName: z.string().optional().nullable(),
    password: isEditMode
      ? z.string().optional().nullable()
      : z.string().min(6, 'Password must be at least 6 characters long'),
    email: z.string().email().optional().nullable(),
    phone: z
      .string()
      .min(8, 'Phone must contain at least 8 digits')
      .max(10, 'Phone must contain no more than 10 digits')
      .refine(value => /^[1-9]/.test(value), {
        message: 'Phone number must not start with 0',
      }),
    phoneExt: z.record(z.any()),
    roles: z.array(z.record(z.any()))
  })

type userFormType = z.infer<ReturnType<typeof getFormSchema>>

const UserForm = ({ initialData, onSubmit }: { initialData?: userFormType; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()
  const isEditMode = !!id

  const formSchema = getFormSchema(isEditMode)

  const {
    data: Roles,
    isLoading: isRolesLoading
  } = useSWR(apiConfigs.routes.users.roles, fetcher.get)

  const { reset, handleSubmit, control, watch } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phoneExt: {},
      roles: initialData?.roles || []
    }
  })

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        phoneExt:
          countries.find((country) => country?.countryCallingCode === `${initialData?.phoneExt?.trim()}`) || ({} as any)
      })
    }
  }, [initialData])

  const submit = (data: any) => {
    console.log(data)
    onSubmit({ ...data, phoneExt: '+965', roles: data.roles.map((item: any) => item.id) })
  }

  return (
    <CardContentContainer
      title={isEditMode ? 'Update Admin User' : 'Create Admin User'}
      mainContent={
        <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='First Name' name='firstName' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Last Name' name='lastName' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Email' name='email' />
            </Grid>

            <Grid item xs={2}>
              <CustomCountrySelect
                options={countries as any}
                control={control}
                label='phoneExt'
                name='phoneExt'
                value={watch('phoneExt') as any || null}
              />
            </Grid>
            <Grid item xs={4}>
              <CustomTextField control={control} label='Phone Number' name='phone' />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={Roles?.data || null}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Roles'
                name='roles'
                loading={isRolesLoading}
                multiple
              />
            </Grid>
           
           {
              !isEditMode && (
                <Grid item xs={6}>
                  <CustomTextField type='password' control={control} label='Password' name='password' />
                </Grid>
              )
           }
            
          
          </Grid>
          <Grid container spacing={2} className='mt-2'>
            <Grid item xs={2}>
              <Button variant='contained' type='submit'>
                {isEditMode ? 'Save Changes' : 'Create'}
              </Button>
            </Grid>
          </Grid>
        </form>
      }
    />
  )
}

export default UserForm
