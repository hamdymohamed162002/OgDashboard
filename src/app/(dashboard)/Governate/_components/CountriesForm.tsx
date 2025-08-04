'use client'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import { z } from 'zod'

const formSchema = z.object({
  Name: z.string().min(1, 'Field is required'),
  NameForeign: z.string().min(1, 'Field is required'),

})

const CountriesForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const { id } = useParams()

  const {
    reset,
    handleSubmit,
    control,
    formState: { isLoading }
  } = useForm({
    resolver: zodResolver(formSchema)
  })

  useEffect(() => {
    if (initialData) reset({ ...initialData })
  }, [initialData])

  const submit = (data: any) => {
    onSubmit({ ...data })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title={id ? 'Update Country' : 'Add New Country'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name Ar' name='NameForeign' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name En' name='Name' />
            </Grid>



            <Grid item xs={12}>
              <Button type='submit' variant='contained' disabled={isLoading}>
                {id ? 'Save Changes' : 'Add Governorates'}
              </Button>
            </Grid>
          </Grid>
        }
      />

    </form>
  )
}

export default CountriesForm
