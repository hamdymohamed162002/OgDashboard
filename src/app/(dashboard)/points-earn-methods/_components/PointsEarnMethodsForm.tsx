'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

enum PointsTransactionsType {
  IncomeFromRegisteration = 1,
  IncomeFromUpgradeAccount = 2,
  IncomeFromReferral = 3,
  IncomeFromOrder = 4,
  OutcomeFromRedeem = 9
}
const PointsTransactions = [
  { id: 'IncomeFromRegistration', text: 'Income From Registeration' },
  { id: 'IncomeFromUpgradeAccount', text: 'Income From Upgrade Account' },
  { id: 'IncomeFromReferral', text: 'Income From Referral' },
  { id: `IncomeFromOrder`, text: 'Income From Order' },

]

const formSchema = z.object({
  status: z.object({
    id: z.string(),
    text: z.string()
  }),
  pointsValue: z.union([z.string(), z.number()])
})

type formType = z.infer<typeof formSchema>

const PointsEarnMethodsForm = ({
  initialData,
  onSubmit
}: {
  initialData?: formType
  onSubmit: (data: FieldValues) => void
}) => {
  const router = useRouter()
  const { id } = useParams()

  const { reset, handleSubmit, control, watch } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      status: { id: 0, text: '' }
    }
  })


  useEffect(() => {
    if (initialData) {
      
      reset({
        ...initialData,
        //@ts-ignore
        status: PointsTransactions.find(item => (item.id == initialData.statusNotes)
        )
      })
    }
  }, [initialData])

  const submit = (data: any) => {
    onSubmit({ ...data, status:PointsTransactionsType[data?.status?.id]  })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title='Points Earn Method'
        mainContent={
          <>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                
              <CustomAutocomplete
                  control={control}
                  name='status'
                  options={PointsTransactions || []}
                  getOptionLabel={(option: any) => option.text}
                  label='Status'
                  disabled={id ? true : false}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} name='pointsValue' label='Value' />
              </Grid>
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
    </form>
  )
}

export default PointsEarnMethodsForm
