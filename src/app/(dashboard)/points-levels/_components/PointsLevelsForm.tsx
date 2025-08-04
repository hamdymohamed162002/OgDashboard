'use client'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

const formSchema = z.object({
  title: z.string().min(1, 'Field is required'),
  titleForeign: z.string().min(1, 'Field is required'),
  benefits: z.string().min(1, 'Field is required'),
  benefitsForeign: z.string().min(1, 'Field is required'),
  pointsValue: z.union([z.string(), z.number()]),
  imageBase64: z.string(),
  imageActiveBase64: z.string(),
  // pointsConversionValue: z.string().regex(/^\d+$/, 'Points value must be a positive number')
})

type formType = z.infer<typeof formSchema>

const PointsLevelsForm = ({
  initialData,
  onSubmit
}: {
  initialData?: formType & { serviceId: number, imageUrl: string ,imageActiveUrl:string}
  onSubmit: (data: FieldValues) => void
}) => {
  const router = useRouter()
  const { id } = useParams()

  const { reset, handleSubmit, control, watch } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {}
  })

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData
      })
    }
  }, [initialData])

  const submit = (data: any) => {
    onSubmit({ ...data ,pointsConversionValue:0})
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
    <CardContentContainer
      title='Points Level'
      mainContent={

         <>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='title' label='Title EN' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='titleForeign' label='Title AR' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='benefits' helperText='separated with ";"'  multiline rows={3} label='Benefits EN' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control}   name='benefitsForeign' helperText='separated with ";"'  multiline rows={3} label='Benefits AR' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField   type='number'      inputProps={{ min: 0 }} control={control} name='pointsValue' label='Value' />
            </Grid>
            {/* <Grid item xs={6}>
                <CustomTextField
                  control={control}
                  label={'Points Conversion Value'}
                  name='pointsConversionValue'
                  type='number'
                  helperText='Earning Point For each 1 KWD'
                  inputProps={{ min: 0 }}
                />
              </Grid> */}
          </Grid>

          <Grid container spacing={2} className='mt-2'>
            <Grid item>
              <Button variant='contained' type='submit'>
                {id ? 'Save Changes' : 'Add Points Level'}
              </Button>
            </Grid>
          </Grid>
       </>


      }


    />
          <CardContentContainer
      title="Points Level Icon "
      mainContent={<CustomFileInput control={control} name="imageBase64" initialValue={initialData?.imageUrl} />}
    />
    <CardContentContainer
      title="Active Points Level Icon "
      mainContent={<CustomFileInput control={control} name="imageActiveBase64" initialValue={initialData?.imageActiveUrl} />}
    />
    </form>
  )
}

export default PointsLevelsForm
