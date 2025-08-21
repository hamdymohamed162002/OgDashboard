'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'

import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { FieldValues, set, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import moment from 'moment'
import { countries } from '@core/components/CustomInputs/jsonData'
import Link from 'next/link'
import axiosInstance from '@/@core/utils/axiosInstance'

import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import { GridColDef } from '@mui/x-data-grid'
import {
  Accordion,
  AccordionSummary,
  Card,
  CardHeader,
  Grid,
  Stack,
  TextField,
  Tooltip,
  Typography,
  AccordionDetails,
  Divider,
  MenuItem,
  InputAdornment
} from '@mui/material'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  VariantId: z.any(),
  Image: z.any(),
  ShowNoteInApp: z.any().optional(),

})

type formType = z.infer<typeof formSchema>

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()



  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: ''
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.VariantsTypes.all, url => fetcher.get(url))



  useEffect(() => {
    mutate()
  }, [searchCriteria])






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
      ShowNoteInApp: false
    }
  })

  useEffect(() => {
    if (initialData) {
      console.log(initialData?.categories)
      reset({
        ...initialData,
      Image: '',

    })
  }},[])


  useEffect(() => {
    if (initialData) {
      console.log(initialData?.categories)
      reset({
        ...initialData,

       Image:initialData?.imageUrl || '',
       Name: initialData?.Name || '',
       NameForeign:initialData?.NameForeign || ''
      })

    }
  }, [initialData, reset,])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,
        role: 3,
        categories: data?.category?.map((item: any) => item.id),

        countryId: data.country?.id,
        cityId: data.city?.id,
        isCompany: true,
        isSubscriped: data.isSubscriped,
        subscriptionExpiryDate: data.isSubscriped ? moment(data.subscriptionEndDate).toISOString() : null,
        phoneExt: data.phoneExt?.countryCallingCode,
        username: `${data.firstName} ${data.lastName}`
      }

      delete formattedData.category
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting dates:', error)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex justify-between pb-2'>
          <h3 className='text-2x  l font-semibold'>Add New Value</h3>
          <div className='flex gap-2'>
            <Button 
              variant='outlined' 
              color='secondary' 
              type='button'
              onClick={() => {
                reset()
                router.push('/Variantsvalue')
              }}
            >
              Discard
            </Button>
            <Button variant='contained' type='submit'>
              Create
            </Button>
          </div>
        </Grid>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className=' w-full  '>
              <div className='flex items-center justify-between w-full  px-3 text-[#303336] text-lg font-medium'>
                Variant information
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
                    // value={searchCriteria.data.paymentMethodId}
                    value={watch('VariantId')}
                    onChange={e => {
                      setValue('VariantId',e.target.value)
                    }}
                  >

                    {response?.Data.map((type:any) => (
                      <MenuItem key={type.Id} value={type.Id}>
                        {type.Name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={6}>
                  <CustomTextField control={control} name='Name' label='Variant Value Name (EN)' />
                </Grid>
  <Grid item xs={6}>
                  <CustomTextField control={control} name='NameForeign' label='Variant Value Name (Ar)' />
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
                <Grid item xs={12}>
                  <CustomSwitch control={control} label='Variant Activation Status' name='status' />
                </Grid>
              </Grid>
            </>
          }
        />



          <CardContentContainer
                  title='Category Image'
                  mainContent={<CustomFileInput control={control} name='Image' initialValue={initialData?.imageUrl} />}
                />
      </form>
    </>
  )
}

export default ProvidersForm
