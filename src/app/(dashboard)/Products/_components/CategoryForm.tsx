'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { Button, Grid, MenuItem, TextField } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { FieldValues, useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'
import moment from 'moment'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'

const formSchema = z.object({
  name: z.string().min(3, 'Field is required').max(50),
  nameForeign: z.string().min(3, 'Field is required').max(50),
  mobile: z.string().min(8, 'Phone must contain at least 8 character(s)'),
  status: z.boolean().default(false),
  isSubscriped: z.boolean().default(false),
  address: z.string().min(3, 'Field is required'),
  imageBase64: z.any().optional(),
  phone: z.string().min(3, 'Field is required').max(50),
  firstName: z.string().min(3, 'Field is required').max(50),
  lastName: z.string().min(3, 'Field is required').max(50)
})

const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const {
    reset,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      mobile: '',
      status: false,
      isSubscriped: false,
      address: '',
      imageBase64: '',
      phone: '',
      firstName: '',
      lastName: ''
    }
  })
 const [imageBase64Array, setImageBase64Array] = useState<string[]>([])

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        address: initialData.address || '',
        status: initialData.status ?? false,
        isSubscriped: initialData.isSubscriped ?? false,
        mobile: initialData.mobile || '',
        name: initialData.name || '',
        nameForeign: initialData.nameForeign || '',
        phone: initialData.phone || '',
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || ''
      })
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,
        Image: imageBase64Array
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  const handleAddImage = () => {
    setImageBase64Array(prev => [...prev, ''])
  }

  const handleImageChange = (index: number, base64: string) => {
    setImageBase64Array(prev => {
      const updated = [...prev]
      updated[index] = base64
      return updated
    })
  }

  const handleImageRemove = (index: number) => {
    setImageBase64Array(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <Grid container className='flex justify-between pb-2'>
        <h3 className='text-2xl font-semibold'>Create New Product</h3>
        <div className='flex gap-2'>
          <Button variant='outlined' color='secondary' type='button'>
            Discard
          </Button>
          <Button variant='contained' type='submit'>
            Create
          </Button>
        </div>
      </Grid>

      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Product Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField select fullWidth label='Duplicate From' onChange={e => {}}>
                <MenuItem value=''>All</MenuItem>
                {PaymentTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <TextField select fullWidth label='Container' onChange={e => {}}>
                <MenuItem value=''>All</MenuItem>
                {PaymentTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <CustomTextField control={control} name='nameForeign' label='Product Name (AR)' />
            </Grid>

            <Grid item xs={6}>
              <CustomSwitch control={control} label='Product Activation Status' name='status' />
            </Grid>
          </Grid>
        }
      />

      <CardContentContainer
        title='Add Variant'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Add Variant</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField select fullWidth label='Duplicate From' onChange={e => {}}>
                <MenuItem value=''>All</MenuItem>
                {PaymentTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <TextField select fullWidth label='Container' onChange={e => {}}>
                <MenuItem value=''>All</MenuItem>
                {PaymentTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <Button variant='contained' color='primary' size='small'>Add Variant Type</Button>
            </Grid>
          </Grid>
        }
      />

      <CardContentContainer
        title='Pricing'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Pricing</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <CustomTextField control={control} name='nameForeign' label='Product Name (AR)' />
            </Grid>
          </Grid>
        }
      />

   {imageBase64Array.map((img, index) => (
      <CardContentContainer
           title='Category Images'
           mainContent={
             <Grid container spacing={3}>

  <Grid item xs={12} key={index}>
                   <CustomFileInput
                     control={control}
                     name={`imageBase64_${index}`}
                     initialValue={img}
                     label={`Category Image ${index + 1}`}
                     // Custom onChange via effect below
                     rules={{
                       validate: (val:any) => !!val || 'Image is required'
                     }}
                   />
                   <Button
                     color='error'
                     variant='text'
                     size='small'
                     onClick={() => handleImageRemove(index)}
                     style={{ marginTop: '8px' }}
                   >
                     Remove Image
                   </Button>
                 </Grid>
             </Grid>
           }
         />

               ))}

            <Grid item xs={12}>
                 <Button variant='contained' onClick={handleAddImage}>
                   Add Category Image
                 </Button>
               </Grid>
    </form>
  )
}

export default ProvidersForm
