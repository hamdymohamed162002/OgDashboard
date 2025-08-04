'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { countries } from '@/@core/components/CustomInputs/jsonData'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { isBase64Image } from '@/utils/IsUrl'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid, Switch, FormControlLabel } from '@mui/material'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FieldValues, useForm, Controller } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  name: z.string().min(1, 'Field is required').max(100),
  nameForeign: z.string().min(1, 'Field is required').max(100),
  description: z.string().min(1, 'Field is required').max(500),
  descriptionForeign: z.string().min(1, 'Field is required').max(500),
  imageBase64: z.string().min(1, 'Image is required'),
  isComingSoon: z.boolean().optional(),
  id: z.any().optional()
})

type formType = z.infer<typeof formSchema>

const CategoryForm = ({
  initialData,
  onSubmit
}: {
  initialData?: formType & { imageUrl: string; parentId: number }
  onSubmit: (data: FieldValues) => void
}) => {
  const { id } = useParams()
  const { data: countriesResponse } = useSWR(apiConfigs.routes.categories.list, fetcher.get)
  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(formSchema)
  })
  const [selectedCateogry, setSelectedCateogry] = useState<any>(null)
  useEffect(() => {
    if (initialData) {
      let parentId = countriesResponse?.data.find((item: any) => item.id == initialData?.parentId)
      console.log(parentId)
      setSelectedCateogry(parentId)
      reset({ ...initialData, isComingSoon: initialData.isComingSoon ?? false, id: parentId })
    }
  }, [initialData])

  const submit = (data: any) => {
    console.log(data.id?.id)
    const { id, ...rest } = data
    const sanitizedData = {
      ...rest,
      parentId: id?.id
    }

    console.log(sanitizedData)
    if (!isBase64Image(sanitizedData.imageBase64)) {
      delete sanitizedData.imageBase64 // Remove the property if it's a link
    }
    console.log(sanitizedData)
    onSubmit(sanitizedData)
  }
  useEffect(() => {
    console.log(errors)
  }, [errors])
  return (
    <>
      <form onSubmit={handleSubmit(submit)} className='mb-2 space-y-2' autoComplete='off'>
        <Grid container className='flex justify-between pb-2'>
          <h3 className='text-2xl font-semibold'>{id ? 'Category Information' : 'Add Category'}</h3>
          <Button className={id ? 'bg-primary' : 'bg-[#4CB700]'} variant='contained' type='submit'>
            {id ? 'Save Changes' : 'Add Category'}
          </Button>
        </Grid>
        <CardContentContainer
          title='Category Details'
          mainContent={
            <Grid container item xs={12} spacing={3}>
              <Grid item xs={12}>
                <CustomAutocomplete
                  options={countriesResponse?.data || []}
                  getOptionLabel={(option: any) => option.name}

                  defaultValue={selectedCateogry}

                  control={control}
                  label='Parent Cateogry'
                  name='id'

                  // value={
                  //   countriesResponse?.data?.data && Array.isArray(countriesResponse.data?.data)
                  //     ? countriesResponse.data?.data.find((country: any) => country.id == initialData?.countryId)
                  //     : null
                  // }
                  // isOptionEqualToValue={(option, value) => option.id === value?.id} // Match option by `id`
                />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Name En' name='name' />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Name Ar' name='nameForeign' />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField control={control} label='Description En' name='description' multiline rows={5} />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  control={control}
                  label='Description Ar'
                  name='descriptionForeign'
                  multiline
                  rows={5}
                />
              </Grid>
            </Grid>
          }
        />
        <CardContentContainer
          title='Additional Settings'
          mainContent={
            <Grid container item xs={12}>
              <Controller
                name='isComingSoon'
                control={control}
                render={({ field }) => (
                  <FormControlLabel control={<Switch {...field} checked={field.value} />} label='Is Coming Soon?' />
                )}
              />
            </Grid>
          }
        />
        <CardContentContainer
          title='Category Image'
          mainContent={<CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />}
        />
      </form>
    </>
  )
}

export default CategoryForm
