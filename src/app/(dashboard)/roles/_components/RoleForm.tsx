'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'

const roleFormSchema = z.object({
  name: z.string().min(1).max(500),
  nameForeign: z.string().min(1).max(500),
  permissions:  z
  .array(
    z.object({
      id: z.number(),
      name: z.string().min(1, 'Permission name is required'),
    })
  )
  .min(1, 'At least one permission is required'), // Ensure array is not empty
})

type roleFormType = z.infer<typeof roleFormSchema>

const RoleForm = ({ initialData, onSubmit }: { initialData?: roleFormType; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<roleFormType>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      permissions: [] 
    }
  })

  const {
    data: permissions,
    isLoading: isPermissionsLoading,
    mutate
  } = useSWR(apiConfigs.routes.roles.permissions, fetcher.get)

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        permissions: initialData.permissions || [], // Fallback for permissions
      });
    }
  }, [initialData])

  const submit = (data: any) => {
    onSubmit({ ...data, permissionsIds: data.permissions.map((item: any) => item.id) })
  }

  return (
    <CardContentContainer
      title='Create Role'
      mainContent={
        <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name En' name='name' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name Ar' name='nameForeign' />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={permissions?.data || null}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Permissions'
                name='permissions'
                loading={isPermissionsLoading}
                multiple
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} className='mt-2'>
            <Grid item xs={2}>
              <Button type='submit' variant='contained'>
                {initialData ? 'Save' : 'Create'}
              </Button>
            </Grid>
          </Grid>
        </form>
      }
    />
  )
}

export default RoleForm
