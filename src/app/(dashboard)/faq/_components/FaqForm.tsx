'use client'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import { z } from 'zod'

const adsFormSchema = z.object({
  question: z.string().min(1, 'Field is required'),
  answer: z.string().min(1, 'Field is required'),
  questionForeign: z.string().min(1, 'Field is required'),
  answerForeign: z.string().min(1, 'Field is required')
})

const FaqForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const { id } = useParams()

  const {
    reset,
    handleSubmit,
    control,
    formState: { isLoading }
  } = useForm({
    resolver: zodResolver(adsFormSchema)
  })

  useEffect(() => {
    if (initialData) reset(initialData)
  }, [initialData])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-2 faqForm' autoComplete='off'>
      <CardContentContainer
        title={id ? 'Update FAQ' : 'Add New FAQ'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <CustomTextField control={control} label='Question En' name='question' />
            </Grid>
            <Grid item xs={12}>
              <CustomTextField control={control} label='Answer En' name='answer' multiline rows={5} />
            </Grid>
            <Grid item xs={12}>
              <CustomTextField control={control} label='Question Ar' name='questionForeign' />
            </Grid>
            <Grid item xs={12}>
              <CustomTextField control={control} label='Answer Ar' name='answerForeign' multiline rows={5} />
            </Grid>

            <Grid item xs={12}>
              <Button type='submit' variant='contained' disabled={isLoading}>
                {id ? 'Save Changes' : 'Add FAQ'}
              </Button>
            </Grid>
          </Grid>
        }
      />
    </form>
  )
}

export default FaqForm
