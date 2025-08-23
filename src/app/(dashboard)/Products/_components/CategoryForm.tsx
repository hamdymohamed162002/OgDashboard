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
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { fetcher } from '@/@core/utils/clientHelpers'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import CustomFileInputWithNoControl from '@/@core/components/CustomInputs/CustomFileInputWithNoControl'

const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  SellingPrice: z.any(),
  ContainerId: z.any().optional(),
  ImageAssignAsContainer: z.array(z.boolean()).optional()
})

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const { data: session } = useSession()
  const router = useRouter()

  const {
    data: VariantsTypesresponse,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.VariantsTypes.all, url => fetcher.get(url))

  const { data: Containersresponse } = useSWR(apiConfigs.routes.Containers.all, url => fetcher.get(url))

  const { data: VariantValuesresponse } = useSWR(apiConfigs.routes.VariantValues.all, url => fetcher.get(url))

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
      SellingPrice: '',
      Status: false,
      ContainerId: null,
      ImageBase64: '',
      ImageAssignAsContainer: []
    }
  })
  const [imageBase64Array, setImageBase64Array] = useState<string[]>([])
  const [imageAssignAsContainer, setImageAssignAsContainer] = useState<boolean[]>([])

  console.log(errors)
  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        Name: initialData.Name || '',
      })
    }
    if (initialData?.ProductVariants?.length) {
      setProductVariants(
        initialData.ProductVariants.map((pv: any) => ({
          VariantId: pv.VariantId,
          VariantValueId: pv.VariantValueId
        }))
      )
    }
    if (initialData?.Images?.length) {
      setImageBase64Array(initialData.Images)
      // Initialize checkbox states for each image
      setImageAssignAsContainer(new Array(initialData.Images.length).fill(false))
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,
        Images: imageBase64Array,
        ImageAssignAsContainer: imageAssignAsContainer,
        ProductVariants: productVariants,
        StoreId: session?.user?.StoreId || null // Use companyId from session
      }
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }
  const [productVariants, setProductVariants] = useState<{ VariantId: number; VariantValueId: number }[]>([])
  const handleAddVariant = () => {
    setProductVariants(prev => [...prev, { VariantId: 0, VariantValueId: 0 }])
  }

  const handleVariantChange = (index: number, field: 'VariantId' | 'VariantValueId', value: number) => {
    setProductVariants(prev => {
      const updated = [...prev]
      updated[index][field] = value
      return updated
    })
  }

  const handleRemoveVariant = (index: number) => {
    setProductVariants(prev => prev.filter((_, i) => i !== index))
  }

  const handleAddImage = () => {
    setImageBase64Array(prev => [...prev, ''])
    setImageAssignAsContainer(prev => [...prev, false])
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
    setImageAssignAsContainer(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <Grid container className='flex justify-between pb-2'>
        <h3 className='text-2xl font-semibold'>{initialData ? `Product ID #${initialData?.Id || ''}` : 'Create New Product'}</h3>
        <div className='flex gap-2'>
          <Button
            variant='outlined'
            color='secondary'
            type='button'
            onClick={() => {
              reset()
              router.push('/Products')
            }}
          >
            Discard
          </Button>
          <Button variant='contained' type='submit'>
            {initialData ? 'Save' : 'Create'}
          </Button>
        </div>
      </Grid>

      <CardContentContainer
        title='Company Information'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Product Information</div>}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField
                select
                fullWidth
                label='Container'
                value={watch('ContainerId')}
                onChange={(e:any) => setValue('ContainerId', e?.target?.value)}
              >
                {Containersresponse?.Data.map((type: any) => (
                  <MenuItem key={type.Id} value={type.Id}>
                    {type.Name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='Name' label='Product Name (En)' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} name='NameForeign' label='Product Name (AR)' />
            </Grid>

            <Grid item xs={6}>
                              <CustomSwitch control={control} label='Product Activation Status' name='Status' color="success" />
            </Grid>
          </Grid>
        }
      />

      <CardContentContainer
        title='Add Variant'
        headerContent={<div className='px-3 text-lg font-medium text-[#303336]'>Add Variant</div>}
        mainContent={
          <Grid container spacing={3}>
            {productVariants.map((variant, index) => (
              <Grid container item spacing={2} key={index}>
                <Grid item xs={5}>
                  <TextField
                    select
                    fullWidth
                    label='Variant Type'
                    value={variant.VariantId}
                    onChange={e => handleVariantChange(index, 'VariantId', Number(e.target.value))}
                  >
                    <MenuItem value={0}>Select</MenuItem>
                    {VariantsTypesresponse?.Data.map((type: any) => (
                      <MenuItem key={type.Id} value={type.Id}>
                        {type.Name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                        <Grid item xs={5}>
  <TextField
    select
    fullWidth
    label='Variant Value'
    value={variant.VariantValueId}
    onChange={e => handleVariantChange(index, 'VariantValueId', Number(e.target.value))}
    disabled={!VariantsTypesresponse?.Data.find((t: any) => t.Id === variant.VariantId)?.VariantValues?.length}
  >

    {VariantsTypesresponse?.Data.find((t: any) => t.Id === variant.VariantId)?.VariantValues?.map((val: any) => (
      <MenuItem key={val.Id} value={val.Id}>
        {val.Name}
      </MenuItem>
    ))}
  </TextField>
</Grid>

                <Grid item xs={2}>
                  <Button color='error' variant='text' onClick={() => handleRemoveVariant(index)}>
                    Remove
                  </Button>
                </Grid>
              </Grid>
            ))}

            <Grid item xs={12}>
              <Button variant='contained' color='primary' size='small' onClick={handleAddVariant}>
                Add Variant
              </Button>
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
              <CustomTextField control={control} name='SellingPrice' label='Selling Price' />
            </Grid>
          </Grid>
        }
      />

      {imageBase64Array.map((img, index) => (
        <CardContentContainer
          title='Product Images'
          mainContent={
            <Grid container spacing={3}>
              <Grid item xs={12} key={index}>
                <CustomFileInputWithNoControl
                  initialValue={img}
                  label={`Product Image ${index + 1}`}
                  // Custom onChange via effect below

                onChange={(base64: any) => {
                  console.log(base64)
                  handleImageChange(index, base64)
                }}
                />
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12}>
                    <CustomSwitch 
                      control={control} 
                      label='Assign As Container Photo' 
                      name={`ImageAssignAsContainer_${index}`}
                      checked={imageAssignAsContainer[index] || false}
                      onChange={(checked: boolean) => {
                        const newArray = [...imageAssignAsContainer]
                        newArray[index] = checked
                        setImageAssignAsContainer(newArray)
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      color='error'
                      variant='text'
                      size='small'
                      onClick={() => handleImageRemove(index)}
                      sx={{ 
                        fontSize: '14px',
                        fontWeight: '400',
                        borderRadius: '6px',
                        padding: '6px 12px'
                      }}
                    >
                      Remove Image
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          }
        />
      ))}

      <Grid item xs={12}>
        <Button 
          variant='contained' 
          onClick={handleAddImage}
          sx={{ 
            fontSize: '14px',
            fontWeight: '400',
            borderRadius: '8px',
            padding: '8px 16px'
          }}
        >
          Add Product Image
        </Button>
      </Grid>
    </form>
  )
}

export default ProvidersForm
