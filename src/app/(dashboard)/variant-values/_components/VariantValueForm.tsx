'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'

import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import { Grid, TextField, MenuItem, FormControlLabel, Checkbox } from '@mui/material'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  VariantId: z.any(),
  Image: z.any(),
  ShowNoteInApp: z.boolean().optional(),
  Status: z.boolean().optional(),
  descriptionForeign: z.string().optional()
})

type formType = z.infer<typeof formSchema>

const VariantValueForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()

  const {
    data: response,
    isLoading
  } = useSWR(apiConfigs.routes.VariantsTypes.all, url => fetcher.get(url))






  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,

  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Name: '',
      NameForeign: '',
      VariantId: '',
      Image: '',
      ShowNoteInApp: false,
      Status: true,
      descriptionForeign: ''
    }
  })

  


  useEffect(() => {
    if (initialData) {
      console.log('Initial data for form:', initialData)
      reset({
        Name: initialData?.Name || '',
        NameForeign: initialData?.NameForeign || '',
        VariantId: initialData?.VariantId || '',
        Image: initialData?.Image || '',
        ShowNoteInApp: initialData?.ShowNoteInApp || false,
        Status: initialData?.Status === 1,
        descriptionForeign: initialData?.Notes || ''
      })
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        Name: data.Name,
        NameForeign: data.NameForeign,
        VariantId: data.VariantId,
        Image: data.Image,
        ShowNoteInApp: data.ShowNoteInApp || false,
        Status: data.Status ? 1 : 0,
        Notes: data.descriptionForeign || ''
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  return (
    <>
      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-search-bar :global(.MuiInputBase-root) {
            height: 32px !important;
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputLabel-root) {
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputBase-input) {
            font-size: 0.75rem !important;
            padding: 6px 8px !important;
          }
        }
      `}</style>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex flex-col md:flex-row justify-between pb-2 gap-3'>
          <h3 className='text-xl md:text-2xl font-semibold'>{initialData ? `Variant Value ID #${initialData?.Id || ''}` : 'Create New Variant Value'}</h3>
          <div className='flex gap-2 flex-wrap'>
            <Button 
              variant='outlined' 
              color='secondary' 
              type='button'
              onClick={() => {
                reset()
                router.push('/variant-values')
              }}
              size='small'
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              Discard
            </Button>
            <Button 
              variant='contained' 
              type='submit'
              size='small'
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              {initialData ? 'Save' : 'Create'}
            </Button>
          </div>
        </Grid>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Variant Information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    select
                    fullWidth
                    label='Variants Type'
                    value={watch('VariantId')}
                    onChange={e => {
                      setValue('VariantId', e.target.value)
                    }}
                  >
                    <MenuItem value=''>Select Variant Type</MenuItem>
                    {response?.Data?.map((type: any) => {
                      // Map the Type enum to readable names
                      let typeDisplayName = type.Name;
                      if (type.Type) {
                        switch (type.Type) {
                          case 1: typeDisplayName = `${type.Name} (Radio Buttons)`; break;
                          case 2: typeDisplayName = `${type.Name} (Button With Icon)`; break;
                          case 3: typeDisplayName = `${type.Name} (Button)`; break;
                          case 4: typeDisplayName = `${type.Name} (Dropdown List)`; break;
                          case 5: typeDisplayName = `${type.Name} (Color Swatch)`; break;
                          default: typeDisplayName = `${type.Name} (Type ${type.Type})`;
                        }
                      }
                      return (
                        <MenuItem key={type.Id} value={type.Id}>
                          {typeDisplayName}
                        </MenuItem>
                      );
                    })}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='Name' label='Variant Value Name (EN)' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='NameForeign' label='Variant Value Name (AR)' />
                </Grid>
                <Grid item xs={12}>
                  <CustomTextField
                    control={control}
                    label='EN Description'
                    name='descriptionForeign'
                    multiline
                    rows={5}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={watch('ShowNoteInApp') || false}
                        onChange={(e) => setValue('ShowNoteInApp', e.target.checked)}
                        color="primary"
                      />
                    }
                    label="Show Note In App"
                  />
                  <div className="mt-4">
                    <CustomSwitch control={control} label='Variant Activation Status' name='Status' color="success" />
                  </div>
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Variant Value Image'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Variant Value Image
              </div>
            </div>
          }
          mainContent={<CustomFileInput control={control} name='Image' initialValue={initialData?.Image} />}
        />
      </form>
    </>
  )
}

export default VariantValueForm
