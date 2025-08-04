'use client'

import React, { useEffect } from 'react'
import CustomDatePicker from '@/@core/components/CustomInputs/CustomDatePicker'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams } from 'next/navigation'
import { useForm, useFormState, useWatch } from 'react-hook-form'
import { FieldValues } from 'react-hook-form/dist/types/fields'
import { z } from 'zod'
import dayjs from 'dayjs'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import useSWR from 'swr'
import { apiConfigs } from '@/configs/apiConfigs'
import { fetcher } from '@/@core/utils/clientHelpers'

// Schema definition

const formSchema = z
  .object({
    title: z.string().min(1, 'Name in Arabic is required').max(30, 'Name in Arabic must not exceed 30 characters'),
    code: z.string().min(1, 'Coupon Code is required'),
    titleForeign: z
      .string()
      .min(1, 'Name in English is required')
      .max(30, 'Name in Arabic must not exceed 30 characters'),
    description: z.string().optional(),
    descriptionForeign: z.string().optional(),
    discountValue: z
      .string()
      .min(1, 'Discount value is required')
      .regex(/^\d+$/, 'Discount value must be a positive number'),
expireDate: z
  .string()
  .nonempty('Expiry date is required') // Ensure it checks for non-empty values
  .refine((value) => !isNaN(Date.parse(value)), {
    message: 'Expiry date must be a valid date'
  }),

    isPoints: z.boolean(),
     isVisible : z.boolean(),
    pointsValue: z.string().regex(/^\d+$/, 'Points value must be a positive number').optional(),
    minimumOrderValue: z
      .string()
      .min(1, 'Minimum order value is required')
      .regex(/^\d+$/, 'Minimum order value must be a positive number'),
    useCount: z.string().min(1, 'Use count is required').regex(/^\d+$/, 'Use count value must be a positive number'),
    usersCount: z.string().optional(),
    imageBase64: z.string().optional().nullable(),
    collection: z.record(z.any()),
    discountType: z.record(z.any()),
    couponType: z.record(z.any())
  })
  .superRefine((data, ctx) => {
    // Check if isPoints is true and pointsValue is invalid
    if (data.isPoints && (!data.pointsValue || !/^\d+$/.test(data.pointsValue))) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['pointsValue'],
        message: 'Points value is required and must be a positive number when Is Points is true'
      })
    }

    // Check if isPoints is true and pointsConversionValue is invalid
  })

// Component definition
const CouponsForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const { id } = useParams()
  const { data: CollectionResponse } = useSWR(apiConfigs.routes.CouponsCollections.list, fetcher.get)
  const {
    reset,
    handleSubmit,
    control,
    formState: { isLoading },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...initialData,
      collection: initialData?.collection,
      couponType:
        [
          {
            id: 1,
            title: 'Visit'
          },
          {
            id: 2,
            title: 'Service'
          }
        ].find((couponType: any) => couponType.id === initialData?.couponType) || {
          id: 1,
          title: 'Visit'
        },
      discountType:
        [
          {
            id: 1,
            title: 'Percentage'
          },
          {
            id: 2,
            title: 'Fixed Value'
          }
        ].find((couponType: any) => couponType.id === initialData?.discountType) ||  {
          id: 1,
          title: 'Percentage'
        }
    }
  })
  const isPoints = useWatch({ control, name: 'isPoints' })
  const collection = useWatch({ control, name: 'collection' })
  // Debugging validation errors
  const { errors } = useFormState({ control })

  useEffect(() => {
    if (initialData) console.log(initialData?.couponsCollection?.id, CollectionResponse?.data)

    console.log(
      CollectionResponse?.data?.find((collection: any) => collection.id === initialData?.couponsCollection?.id)
    )
    reset({
      ...initialData,
      collection: CollectionResponse?.data?.find(
        (collection: any) => collection.id === initialData?.couponsCollection?.id
      ),
      couponType: [
        {
          id: 1,
          title: 'Visit'
        },
        {
          id: 2,
          title: 'Service'
        }
      ].find((couponType: any) => couponType.id === initialData?.couponType),
      discountType: [
        {
          id: 1,
          title: 'Percentage'
        },
        {
          id: 2,
          title: 'Fixed Value'
        }
      ].find((couponType: any) => couponType.id === initialData?.discountType)
    })
  }, [initialData, CollectionResponse])

  const submit = (data: any) => {
    const postData = {
      ...data,
      collectionId: data.collection.id,
      discountType: data.discountType.id,
      usersCount: data.usersCount == '' ? null : data.usersCount,
      couponType: data?.couponType?.id
    }
    onSubmit(postData)
  }

  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title={id ? 'Update Coupon' : 'Add New Coupon'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name En' name='title' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Name Ar' name='titleForeign' />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={[
                  {
                    id: 1,
                    title: 'Visit'
                  },
                  {
                    id: 2,
                    title: 'Service'
                  }
                ]}
                getOptionLabel={(option: any) => option.title}
                control={control}
                label='Coupon Type'
                name='couponType'
                defaultValue={[
                  {
                    id: 1,
                    title: 'Visit'
                  },
                  {
                    id: 2,
                    title: 'Service'
                  }
                ].find((couponType: any) => couponType.id === initialData?.couponType)}
                notUniqe={true}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Coupon Code' name='code' />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={[
                  {
                    id: 1,
                    title: 'Percentage'
                  },
                  {
                    id: 2,
                    title: 'Fixed Value'
                  }
                ]}
                getOptionLabel={(option: any) => option.title}
                control={control}
                label='Discount Type'
                name='discountType'
                defaultValue={
                  initialData?.discountType == 1 ?   {
                    id: 1,
                    title: 'Percentage'
                  }: initialData?.discountType == 2 ?
                  {
                    id: 2,
                    title: 'Fixed Value'
                  }
                  :
                  {
                    id: 1,
                    title: 'Percentage'
                  }
                }
                notUniqe={true}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField
                control={control}
                label={'Discount Value'}
                name='discountValue'
                type='number'
                inputProps={{ min: 0 }}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomDatePicker error={
                errors.expireDate ? true : false
              } minDate={dayjs(new Date())} control={control} label='Expiry Date' name='expireDate' />
              {errors.expireDate && <p style={{ color: '#FF4C51' }}> {String(errors.expireDate.message)}</p>}

            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Description EN' name='description' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Description AR' name='descriptionForeign' />
            </Grid>
             <Grid item xs={6}>
              <CustomSwitch control={control} label='Is Visible?' name='isVisible' />
            </Grid>
            <Grid item xs={6}>
              <CustomSwitch control={control} label='Is Points?' name='isPoints' />
            </Grid>


            {isPoints && (
              <Grid item xs={6}>
                <CustomTextField
                  control={control}
                  label={'Points Value'}
                  name='pointsValue'
                  type='number'
                  inputProps={{ min: 0 }}
                />
              </Grid>
            )}

            <Grid item xs={6}>
              <CustomTextField
                control={control}
                label={'Minimum Order Value'}
                name='minimumOrderValue'
                type='number'
                inputProps={{ min: 0 }}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField
                control={control}
                label='Use Count'
                name='useCount'
                type='number'
                inputProps={{ min: 0 }}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField
                control={control}
                label='Users Count'
                name='usersCount'
                type='number'
                inputProps={{ min: 0 }}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={CollectionResponse?.data || []}
                getOptionLabel={(option: any) => option.title}
                control={control}
                label='Collection'
                name='collection'
                defaultValue={CollectionResponse?.data?.find(
                  (collection: any) => collection.id == initialData?.couponsCollection?.id
                )}
                notUniqe={true}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
              />
            </Grid>
            <Grid item xs={12}>
              <Button type='submit' variant='contained' disabled={isLoading}>
                {id ? 'Save Changes' : 'Add Coupon'}
              </Button>
            </Grid>
          </Grid>
        }
      />
      {isPoints && (
        <CardContentContainer
          title='Coupon Image'
          mainContent={<CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />}
        />
      )}
    </form>
  )
}

export default CouponsForm
