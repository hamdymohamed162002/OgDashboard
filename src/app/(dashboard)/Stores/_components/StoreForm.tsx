'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { Button, Grid, MenuItem, TextField } from '@mui/material'
import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { FieldValues, useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'
import moment from 'moment'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import { countries } from '@core/components/CustomInputs/jsonData'
import AreasMultiSelect from '@/@core/components/CustomInputs/AreasAutoComplete'
import { useRouter } from 'next/navigation'

const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  StoreLink: z.string().min(3, 'Field is required').max(255),
  Status: z.boolean().default(true),
  FirstName: z.string().min(3, 'Field is required').max(50),
  LastName: z.string().min(3, 'Field is required').max(50),
  PhoneExt: z.any(),
  PhoneNumber: z.string().min(3, 'Field is required').max(20, 'Phone number cannot exceed 20 characters'),
  Email: z.string().email('Invalid email address'),
  
  CommissionType: z.number().default(1),
  CommissionValue: z.number().default(0),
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

const StoreForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const [AreaShippingFees, setAreaShippingFees] = useState<any>([])
  const router = useRouter()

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
      Status: true,
      FirstName: '',
      LastName: '',
      PhoneExt: { countryCallingCode: '+965' },
      PhoneNumber: '',
      Email: '',
      
      CommissionType: 1,
      CommissionValue: 0,
      BankName: '',
      AccountNumber: '',
      Iban: '',
      AccountHolderName: '',
      SwiftCode: '',
      Image: '',
      Banners: []
    }
  })
  
  const [imageBase64Array, setImageBase64Array] = useState<string[]>([])

  useEffect(() => {
    if (initialData) {
      const formattedPhoneExt = initialData?.User?.PhoneExt ? 
        { countryCallingCode: `+${initialData.User.PhoneExt}` } : 
        { countryCallingCode: '+965' }
      
      const formData = {
        Name: initialData?.Name || '',
        NameForeign: initialData?.NameForeign || '',
        StoreLink: initialData?.StoreLink || '',
        Status: Boolean(initialData?.Status),
        FirstName: initialData?.User?.FirstName || '',
        LastName: initialData?.User?.LastName || '',
        PhoneExt: formattedPhoneExt,
        PhoneNumber: initialData?.User?.PhoneNumber || '',
        Email: initialData?.User?.Email || '',

        CommissionType: Number(initialData?.CommissionType) || 1,
        CommissionValue: Number(initialData?.CommissionValue) || 0,
        BankName: initialData?.BankName || '',
        AccountNumber: initialData?.AccountNumber || '',
        Iban: initialData?.Iban || '',
        AccountHolderName: initialData?.AccountHolderName || '',
        SwiftCode: initialData?.SwiftCode || '',
        Image: initialData?.Image || '',
        Banners: initialData?.Banners || []
      }
      
      reset(formData)

      // Initialize banner images if they exist
      if (initialData?.Banners && Array.isArray(initialData.Banners)) {
        setImageBase64Array(initialData.Banners)
        // Set form values for existing banners
        initialData.Banners.forEach((banner: string, index: number) => {
          setValue(`imageBase64_${index}` as any, banner)
        })
      }

      const deliveryFees = initialData?.StoreDeliveryFees?.length > 0 ? initialData.StoreDeliveryFees : [{ AreasIds: [], DeliveryFee: 0 }]
      setAreaShippingFees(deliveryFees)
    } else {
      setAreaShippingFees([{ AreasIds: [], DeliveryFee: 0 }])
    }
  }, [initialData, reset, setValue])

  useEffect(() => {
    const subscription = watch((value) => {
      const bannerImages: string[] = []
      
      Object.keys(value).forEach(key => {
        if (key.startsWith('imageBase64_')) {
          const fieldValue = value[key as keyof typeof value]
          if (fieldValue && typeof fieldValue === 'string' && fieldValue.trim() !== '') {
            bannerImages.push(fieldValue)
          }
        }
      })
      
      if (JSON.stringify(bannerImages) !== JSON.stringify(imageBase64Array)) {
        setImageBase64Array(bannerImages)
      }
    })
    
    return () => subscription.unsubscribe()
  }, [watch, imageBase64Array])

  const submit = (data: any) => {
    try {
      console.log('Form data before processing:', data)
      console.log('imageBase64Array state:', imageBase64Array)
      
      // Use imageBase64Array directly for banner images
      const bannerImages = imageBase64Array.filter(img => img && img.trim() !== '')
      
      console.log('Banner images to send:', bannerImages)

      const formattedData = {
        ...data,
        StoreDeliveryFees: AreaShippingFees,
        PhoneExt: data?.PhoneExt?.countryCallingCode?.replace('+', '') || '965',
        Status: data.Status ? 1 : 0,
        Banners: bannerImages
      }

      // Remove the individual banner fields from the payload to keep it clean
      Object.keys(formattedData).forEach(key => {
        if (key.startsWith('imageBase64_')) {
          delete (formattedData as any)[key]
        }
      })

      console.log('Final formatted data:', formattedData)
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  const handleAddImage = () => {
    const newIndex = imageBase64Array.length
    setImageBase64Array(prev => [...prev, ''])
    // Initialize the form field for the new banner
    setValue(`imageBase64_${newIndex}` as any, '')
  }

  const handleImageRemove = (index: number) => {
    setImageBase64Array(prev => prev.filter((_, i) => i !== index))
    
    // Remove the form field and reorganize remaining fields
    const currentValues = watch()
    
    // Clear all banner fields
    imageBase64Array.forEach((_, i) => {
      setValue(`imageBase64_${i}` as any, undefined)
    })
    
    // Reorganize remaining banner fields
    const remainingBanners = imageBase64Array.filter((_, i) => i !== index)
    remainingBanners.forEach((banner, i) => {
      const originalIndex = imageBase64Array.findIndex((b, origIdx) => origIdx > index ? origIdx - 1 === i : origIdx === i)
      if (originalIndex !== -1 && originalIndex !== index) {
        const fieldValue = (currentValues as any)[`imageBase64_${originalIndex}`]
        setValue(`imageBase64_${i}` as any, fieldValue || banner)
      }
    })
  }

  const handleAddVariant = () => {
    setAreaShippingFees((prev: any) => [...prev, { AreasIds: [], DeliveryFee: 0 }])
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
        {/* Title and Buttons */}
        <Grid container className='flex flex-col md:flex-row justify-between items-start md:items-center pb-2 gap-3'>
          <h3 className='text-xl md:text-2xl font-semibold text-[#303336]'>
            {initialData ? `Store ID #${initialData?.Id || ''}` : 'Add New Store'}
          </h3>
          <div className='flex gap-3 flex-wrap'>
            <Button 
              variant='outlined' 
              color='secondary' 
              type='button' 
              size='small'
              onClick={() => {
                reset()
                router.push('/stores')
              }}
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
          title='Store Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Store Information
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='Name' label='Store Name (EN)' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='NameForeign' label='Store Name (AR)' />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField control={control} name='StoreLink' label='Store Link' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSwitch control={control} label='Store Status' name='Status' color="success" />
              </Grid>
            </Grid>
          }
        />

        <CardContentContainer
          title='Contact Details'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Contact Details
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='FirstName' label='First Name' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='LastName' label='Last Name' />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomCountrySelect
                  defaultValue={(watch('PhoneExt') as any) || null}
                  value={(watch('PhoneExt') as any) || null}
                  options={countries as any}
                  control={control}
                  label='Country Code'
                  name='PhoneExt'
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField control={control} name='PhoneNumber' label='Phone Number' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='Email' label='Email' />
              </Grid>
            </Grid>
          }
        />

        <CardContentContainer
          title='Commission Type'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Commission Type
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Payout Frequency'
                  value='Monthly'
                  disabled
                  InputProps={{
                    style: { backgroundColor: '#f5f5f5' }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  select
                  fullWidth
                  label='Commission Type'
                  value={watch('CommissionType') || 1}
                  onChange={e => {
                    const value = Number(e.target.value)
                    setValue('CommissionType', value)
                  }}
                >
                  {PaymentTypes.map(type => (
                    <MenuItem key={type.id} value={type.id}>
                      {type.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField 
                  control={control} 
                  name='CommissionValue' 
                  label='Commission Value' 
                  type="number"
                  valueType="number"
                  defaultValue={0}
                />
              </Grid>
            </Grid>
          }
        />

        <CardContentContainer
          title='Bank Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Bank Information
              </div>
            </div>
          }
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='BankName' label='Bank Name' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='AccountNumber' label='Account Number' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='Iban' label='IBAN' />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomTextField control={control} name='AccountHolderName' label='Account Holder Name' />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField control={control} name='SwiftCode' label='Swift Code' />
              </Grid>
            </Grid>
          }
        />

        <CardContentContainer
          title='Orders & Shipping'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Orders & Shipping
              </div>
            </div>
          }
          mainContent={
            <div>
              {(AreaShippingFees || []).map((row: any, index: any) => (
                <Grid container spacing={3} key={index} className='mb-4' alignItems='center'>
                  <Grid item xs={12} md={6}>
                    <AreasMultiSelect
                      value={(row?.AreasIds) || []}
                      onChange={newIds => {
                        const updated = [...(AreaShippingFees || [])]
                        if (updated[index]) {
                          updated[index].AreasIds = newIds || []
                          setAreaShippingFees(updated)
                        }
                      }}
                      label={`Areas for Fee #${index + 1}`}
                      isMultiSelect={true}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      type='number'
                      label='Delivery Fee'
                      fullWidth
                      value={row?.DeliveryFee || 0}
                      onChange={e => {
                        const updated = [...(AreaShippingFees || [])]
                        if (updated[index]) {
                          updated[index].DeliveryFee = parseFloat(e.target.value) || 0
                          setAreaShippingFees(updated)
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button
                      color='error'
                      variant='text'
                      size='small'
                      onClick={() => {
                        const updated = (AreaShippingFees || []).filter((_: any, i: any) => i !== index)
                        setAreaShippingFees(updated)
                      }}
                      sx={{
                        fontSize: '14px',
                        fontWeight: '400',
                        borderRadius: '6px',
                        padding: '6px 12px'
                      }}
                    >
                      Remove
                    </Button>
                  </Grid>
                </Grid>
              ))}
              <Button 
                variant='contained' 
                color='primary' 
                className='mt-2' 
                size='small' 
                onClick={handleAddVariant}
                sx={{
                  fontSize: '14px',
                  fontWeight: '400',
                  borderRadius: '8px',
                  padding: '8px 16px'
                }}
              >
                Area Delivery Fees
              </Button>
            </div>
          }
        />

        <CardContentContainer
          title='Store Logo'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Store Logo
              </div>
            </div>
          }
          mainContent={
            <CustomFileInput control={control} name='Image' initialValue={initialData?.Image} />
          }
        />

        {imageBase64Array.map((img, index) => (
          <CardContentContainer
            key={index}
            title={`Store Banner ${index + 1}`}
            headerContent={
              <div className='w-full'>
                <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                  Store Banner {index + 1}
                </div>
              </div>
            }
            mainContent={
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <CustomFileInput
                    control={control}
                    name={`imageBase64_${index}`}
                    initialValue={img}
                    label={`Store Banner ${index + 1}`}
                    rules={{
                      validate: (val: any) => !!val || 'Image is required'
                    }}
                  />
                  <Button
                    color='error'
                    variant='text'
                    size='small'
                    onClick={() => handleImageRemove(index)}
                    sx={{
                      fontSize: '14px',
                      fontWeight: '400',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      marginTop: '8px'
                    }}
                  >
                    Remove Image
                  </Button>
                </Grid>
              </Grid>
            }
          />
        ))}

        <Grid item xs={12}>
          <Button 
            variant='contained' 
            onClick={handleAddImage}
            size='small'
            sx={{
              fontSize: '14px',
              fontWeight: '400',
              borderRadius: '8px',
              padding: '8px 16px'
            }}
          >
            Add Store Banner
          </Button>
        </Grid>
      </form>
    </>
  )
}

export default StoreForm