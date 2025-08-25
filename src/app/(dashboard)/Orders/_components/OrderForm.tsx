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
  name: z.string().min(3, 'Field is required').max(50),
  nameForeign: z.string().min(3, 'Field is required').max(50),
  email: z.string().optional(),
  mobile: z.string().min(8, 'Phone must contain at least 8 character(s)').max(20, 'Phone number cannot exceed 20 characters'),
  status: z.boolean().default(false),
  isSubscriped: z.boolean().default(false),
  address: z.string().min(3, 'Field is required'),
  imageBase64: z.string().min(3, 'Field is required'),
  category: z.array(z.record(z.any())),
  country: z.record(z.any()),
  city: z.record(z.any()),
  aboutUs: z.string().optional(),
  aboutUsForeign: z.string().optional(),
  phoneExt: z.record(z.any()),
  phone: z.string().min(3, 'Field is required').max(20, 'Phone number cannot exceed 20 characters'),
  firstName: z.string().min(3, 'Field is required').max(50),
  lastName: z.string().min(3, 'Field is required').max(50)
})

type formType = z.infer<typeof formSchema>
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]
const OrderForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'Product  id', flex: 1 },
    {
      field: 'Product Name (EN)  ',
      headerName: 'Product Name (EN) ',
      flex: 1,
      renderCell: params => `${params.value} `
    },

    { field: 'createDate', headerName: 'Category', flex: 1, renderCell: params => `- ` },
    { field: 'sda', headerName: 'STATUS', flex: 1, renderCell: params => `${params.value} ` },
    { field: 'creadsadteDate', headerName: 'ACTION', flex: 1, renderCell: params => `${params.value} ` }
  ]
  const [selectedContainers, setSelectedContainers] = useState<any[]>([])
  const [countryId, setCountryId] = useState<number | null>(null)
  const [cityId, setCityId] = useState<number | null>(null)
  const [citiesResponse, setcitiesResponse] = useState<any>(null)
  const [areasResponse, setareasResponse] = useState<any>(null)
  const [locations, setLocations] = useState<any>(null)
  const [locationError, setLocationError] = useState<any>(null)
  useEffect(() => {
    if (initialData) {
      setCountryId(initialData.countryId || null)
      setCityId(initialData.cityId || null)

    }
  }, [initialData])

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
  } = useSWR(apiConfigs.routes.Company.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.data || []
  }, [response])

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  const refetchCities = async (countryId: any) => {
    axiosInstance
      .get(apiConfigs.routes.cities.all(countryId))
      .then(response => {
        setcitiesResponse(response.data)
      })
      .catch(error => {})
  }



  const [CategoriesS, setCategories] = useState<any>([])
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.categories.all, fetcher.get)



  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      email: '',
      mobile: '',
      status: false,
      isSubscriped: false,
      address: '',
      imageBase64: '',

      country: null,
      city: null,
      area: null,
      phoneExt: countries.find(country => country?.countryCallingCode == initialData?.phoneExt),
      phone: '',
      firstName: '',
      lastName: '',

      category: initialData?.categories || []
    }
  })

  useEffect(() => {
    if (initialData) {
      console.log(initialData?.categories)
      reset({
        ...initialData,

        address: initialData.address || '',

        aboutUs: initialData.aboutUs || '',
        aboutUsForeign: initialData.aboutUsForeign || '',
        status: initialData.status ? true : false,
        city: citiesResponse?.data?.find((item: any) => initialData?.cityId == item?.id) || null,

        area: initialData.area ?? undefined,
        isSubscriped: initialData.isSubscriped ?? false,
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        name: initialData.name || '',
        nameForeign: initialData.nameForeign || '',
        phoneExt: countries.find(country => country?.countryCallingCode == initialData?.phoneExt),
        phone: initialData.phone || '',
        category: initialData?.categories || [],
        subscriptionEndDate: initialData.subscriptionExpiryDate ? moment(initialData.subscriptionExpiryDate) : null,
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || ''
      })
      setLocations({
        lat: initialData?.latitude,
        lng: initialData?.longitude
      })
    }
  }, [initialData, reset, citiesResponse])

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

const [selectedId, setSelectedId] = useState('radio')
const uiOptions = [
  {
    id: 'radio',
    title: 'Radio Buttons',
    description: 'Select one option from a list of choices',
    content: <div className="mt-2 text-sm">◉ Variant Value</div>
  },
  {
    id: 'icon',
    title: 'Button With Icon',
    description: 'Buttons with icon or Photo',
    content: (
      <div className="mt-2 flex items-center space-x-2">
        <div className="w-6 h-6 rounded-full bg-gray-400" />
        <span>Value</span>
      </div>
    )
  },
  {
    id: 'button',
    title: 'Button',
    description: 'Buttons',
    content: (
      <div className="mt-2 bg-gray-100 px-4 py-1 rounded-full w-max text-sm">
        Value
      </div>
    )
  },
  {
    id: 'dropdown',
    title: 'Dropdown List',
    description: 'Compact dropdown menu for selection',
    content: (
      <select className="mt-2 border px-3 py-1 rounded w-full">
        <option>Value</option>
      </select>
    )
  },
  {
    id: 'swatch',
    title: 'Color Swatch',
    description: 'Visual color selection',
    content: (
      <div className="mt-2 flex items-center gap-2">
        {['#FF4FD8', '#D49A6A', '#F2F877', '#0D0D52', '#C6C6C6'].map((color, i) => (
          <div
            key={i}
            className={`w-8 h-8 rounded-full border-2  ${
              i === 0 ? 'border-[#0071BA]' : 'border-transparent'
            }`}
            style={{padding:"4px"}}

          >
            <div  className='rounded-full'        style={{ backgroundColor: color ,width: '100%', height: '100%' }} ></div>
          </div>
        ))}
      </div>
    )
  }
]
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
          <h3 className='text-xl md:text-2xl font-semibold'>Create New Order</h3>
          <div className='flex gap-2 flex-wrap'>
            <Button 
              variant='outlined' 
              color='secondary' 
              type='button'
              onClick={() => {
                reset()
                router.push('/orders')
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
              Create
            </Button>
          </div>
        </Grid>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Order Information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='name' label='Order Name (EN)' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='nameForeign' label='Order Name (AR)' />
                </Grid>
                <Grid item xs={12}>
                  <CustomSwitch control={control} label='Order Activation Status' name='status' color="success" />
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Category Image'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Order Type Selection
              </div>
            </div>
          }
          mainContent={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {uiOptions.map(option => (
                <label
                  key={option.id}
                  className={`relative border rounded-md p-4 cursor-pointer transition-all ${
                    selectedId === option.id ? 'border-[#0071BA]' : 'border-[#C9CCCF]'
                  }`}
                  onClick={() => setSelectedId(option.id)}
                >
                  <div className="flex items-start">
                    <input
                      type="radio"
                      name="uiOption"
                      checked={selectedId === option.id}
                      onChange={() => setSelectedId(option.id)}
                      className="mt-3 mr-3 w-6 h-6 accent-[#0071BA]"
                    />
                    <div>
                      <div className="font-medium text-base text-[#303336]">{option.title}</div>
                      <div className="text-sm text-[#60656C]">{option.description}</div>
                      {option.content}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          }
        />
      </form>
    </>
  )
}

export default OrderForm
