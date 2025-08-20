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
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import { countries } from '@core/components/CustomInputs/jsonData'
import AreasMultiSelect from '@/@core/components/CustomInputs/AreasAutoComplete'
import CustomFileInputWithNoControl from '@/@core/components/CustomInputs/CustomFileInputWithNoControl'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  StoreLink: z.string().min(3, 'Field is required').max(255),
  FirstName: z.string().min(3, 'Field is required').max(50),
  LastName: z.string().min(3, 'Field is required').max(50),
  PhoneExt: z.any(),
  PhoneNumber: z.string().min(3, 'Field is required').max(50),
  Email: z.string().email('Invalid email address'),
  // PayoutFrequency: z.number().optional().default(1),
  // CommissionType: z.number().optional().default(1),
  // CommissionValue: z.any,
  BankName: z.string().min(3, 'Field is required').max(100),
  AccountNumber: z.string().min(3, 'Field is required').max(100),
  Iban: z.string().min(3, 'Field is required').max(100),
  AccountHolderName: z.string().min(3, 'Field is required').max(100),
  SwiftCode: z.string().min(3, 'Field is required').max(50),

  Image: z.string().optional()
})

const PaymentTypes = [
  { name: 'Percentage', id: 1 },
  { name: 'Fixed', id: 2 }
]
const PayoutFrequencyTypes = [
  { name: 'Monthly', id: 1 },
  { name: 'Yearly', id: 2 }
]

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const [AreaShippingFees, setAreaShippingFees] = useState<any>([])

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Name: '',
      NameForeign: '',
      StoreLink: '',
      FirstName: '',
      LastName: '',
      PhoneExt: '+965',
      PhoneNumber: '',
      Email: '',
      PayoutFrequency: 1,
      CommissionType: 1,
      CommissionValue: 0,
      BankName: '',
      AccountNumber: '',
      Iban: '',
      AccountHolderName: '',
      SwiftCode: '',

      Image: ''
    }
  })
  const [imageBase64Array, setImageBase64Array] = useState<string[]>([])
console.log(errors)
  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        Name: initialData?.Name || '',
        NameForeign: initialData?.NameForeign || '',
        StoreLink: initialData?.StoreLink || '',
        FirstName: initialData?.FirstName || '',
        LastName: initialData?.LastName || '',
        PhoneExt: initialData?.PhoneExt || '+965',
        PhoneNumber: initialData?.PhoneNumber || '',
        Email: initialData?.Email || '',
        PayoutFrequency: initialData?.PayoutFrequency ?? 1,
        CommissionType: initialData?.CommissionType ?? 1,
        CommissionValue: initialData?.CommissionValue ?? 0,
        BankName: initialData?.BankName || '',
        AccountNumber: initialData?.AccountNumber || '',
        Iban: initialData?.Iban || '',
        AccountHolderName: initialData?.AccountHolderName || '',
        SwiftCode: initialData?.SwiftCode || '',

        Image: initialData?.Image || ''
      })

      setAreaShippingFees(
        initialData?.StoreDeliveryFees?.length > 0 ? initialData.StoreDeliveryFees : [{ AreasIds: [], DeliveryFee: 0 }]
      )
    } else {
      setAreaShippingFees([{ AreasIds: [], DeliveryFee: 0 }])
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,

        StoreDeliveryFees: AreaShippingFees // <--- add this,
        ,PhoneExt:data?.PhoneExt?.countryCallingCode,
        Banners:imageBase64Array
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
  const handleAddVariant = () => {
    setAreaShippingFees((prev: any) => [...prev, { AreasIds: [], DeliveryFee: 0 }])
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <Grid container className='flex justify-between pb-2'>
        <h3 className='text-2xl font-semibold'>Add New Store</h3>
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
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Store Information </div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Name' label='Store Name (En)' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='NameForeign' label='Store Name (AR)' />
            </Grid>
            <Grid item xs={12}>
              <CustomTextField control={control} name='StoreLink' label='Store Link' />
            </Grid>

            <Grid item xs={6}>
              <CustomSwitch control={control} label='Store  Status' name='status' />
            </Grid>
          </Grid>
        }
      />
      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Contact Details</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='FirstName' label='First Name' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='LastName' label='Last Name' />
            </Grid>

            <Grid item xs={2}>
              <CustomCountrySelect
                defaultValue={(watch('PhoneExt') as any) || null}
                value={(watch('PhoneExt') as any) || null}
                options={countries as any}
                control={control}
                label='Phone Ext'
                name='PhoneExt'
              />
            </Grid>
            <Grid item xs={4}>
              <CustomTextField control={control} name='PhoneNumber' label='Phone' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Email' label='Email' />
            </Grid>
          </Grid>
        }
      />
      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Product Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label='Payout Frequency'
                onChange={e => {
                  console.log(e.target.value)
                  setValue('PayoutFrequency', Number(e))
                }}
              >
                {PayoutFrequencyTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <TextField
                select
                fullWidth
                label='Commission Type'
                onChange={e => {
                  console.log(e.target.value)
                  setValue('CommissionType', Number(e))
                }}
              >
                {PaymentTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <CustomTextField control={control} name='CommissionValue' label='Commission Value' />
            </Grid>
          </Grid>
        }
      />
      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Bank Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} name='BankName' label='Bank Name' />
            </Grid>

            <Grid item xs={6}>
              <CustomTextField control={control} name='AccountNumber' label='Account Number' />
            </Grid>

            <Grid item xs={6}>
              <CustomTextField control={control} name='Iban' label='IBAN' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='AccountHolderName' label='Account Holder Name' />
            </Grid>
            <Grid item xs={12}>
              <CustomTextField control={control} name='SwiftCode' label='Swift Code' />
            </Grid>
          </Grid>
        }
      />
      <CardContentContainer
        title='Add Variant'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Add Variant</div>}
        mainContent={
          <div>
            {AreaShippingFees.map((row: any, index: any) => (
              <Grid container spacing={2} key={index} className='mt-2' alignItems='center'>
                <Grid item xs={6}>
                  <AreasMultiSelect
                    value={row.AreasIds}
                    onChange={newIds => {
                      const updated = [...AreaShippingFees]
                      updated[index].AreasIds = newIds
                      setAreaShippingFees(updated)
                    }}
                    label={`Areas for Fee #${index + 1}`}
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    type='number'
                    label='Delivery Fee'
                    fullWidth
                    value={row.DeliveryFee}
                    onChange={e => {
                      const updated = [...AreaShippingFees]
                      updated[index].DeliveryFee = parseFloat(e.target.value)
                      setAreaShippingFees(updated)
                    }}
                  />
                </Grid>
                <Grid item xs={2}>
                  <Button
                    color='error'
                    variant='text'
                    size='small'
                    onClick={() => {
                      const updated = AreaShippingFees.filter((_: any, i: any) => i !== index)
                      setAreaShippingFees(updated)
                    }}
                  >
                    Remove
                  </Button>
                </Grid>
              </Grid>
            ))}
            <Button variant='contained' color='primary' className='mt-2' size='small' onClick={handleAddVariant}>
              Add Variant Type
            </Button>
          </div>
        }
      />


      <CardContentContainer
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Store Logo</div>}
        mainContent={
          <>
            <CustomFileInput control={control} name='Image' initialValue={initialData?.Image} />
          </>
        }
      />
      {imageBase64Array.map((img, index) => (
        <CardContentContainer
          title='Store Banner'
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12} key={index}>
                <CustomFileInputWithNoControl

                  // name={`imageBase64_${index}`}
                  initialValue={img}
                  label={`Store Banner Image ${index + 1}`}
                onChange={(base64: any) => {
                  console.log(base64)
                  handleImageChange(index, base64)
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
          Add Store Banner
        </Button>
      </Grid>
    </form>
  )
}

export default ProvidersForm
