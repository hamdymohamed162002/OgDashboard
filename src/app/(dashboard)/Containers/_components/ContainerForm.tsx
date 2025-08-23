'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'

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
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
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
import CategoryMultiSelect from '@/@core/components/CustomInputs/CateogryAutoComplete'
import { useSession } from 'next-auth/react'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  CategoryIds: z.any(),
  About: z.string().optional(),
  AboutForeign: z.string().optional(),
  Status: z.boolean().optional()
})

type formType = z.infer<typeof formSchema>
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]
const ContainerForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()
  const columns: GridColDef[] = [
    { field: 'Id', headerName: 'PRODUCT ID', flex: 1 },
    {
      field: 'Name',
      headerName: 'PRODUCT NAME (EN)',
      flex: 1,
      renderCell: params => `${params.value || 'N/A'}`
    },
    {
      field: 'Container',
      headerName: 'CONTAINER NAME',
      flex: 1,
      renderCell: params => `${params.value?.Name || 'N/A'}`
    },
    {
      field: 'Images',
      headerName: 'PRODUCT IMAGE',
      flex: 1,
      renderCell: params => {
        if (params.value && params.value.length > 0) {
          return (
            <img 
              src={params.value[0]} 
              alt="Product" 
              style={{ 
                width: '40px', 
                height: '40px', 
                objectFit: 'cover', 
                borderRadius: '4px' 
              }} 
            />
          )
        }
        return 'No Image'
      }
    },
    { 
      field: 'SellingPrice', 
      headerName: 'PRICE', 
      flex: 1, 
      renderCell: params => `${params.value || 'N/A'}` 
    },
    {
      field: 'Status',
      headerName: 'STATUS',
      flex: 1,
      renderCell: params =>
        params.value ? (
          <div className='bg-[#56CA0029] py-1 px-3 rounded-4xl text-[#56CA00] '>Active</div>
        ) : (
          <div>Inactive</div>
        )
    },
    {
      field: 'actions',
      headerName: 'ACTION',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/Products/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
        </Stack>
      )
    }
  ]
  const [selectedProducts, setSelectedProducts] = useState<any[]>([])

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData
      })
    }
  }, [initialData])

  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
      searchText: '',
      ...(initialData ? { ContainerId: id } : {})
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.Products.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { searchText: text }, pageIndex: 0 }))
  }
  const { data: session } = useSession()
  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response])

  useEffect(() => {
    mutate()
  }, [searchCriteria])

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
      About: '',
      AboutForeign: '',
      CategoryIds: [],
      Status: true
    }
  })

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        About: initialData.About || '',
        AboutForeign: initialData.AboutForeign || '',
        CategoryIds: initialData.CategoryIds || [],
        Status: initialData.Status === 1 ? true : false
      })
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,
        Status: data.Status ? 1 : 0,
        //  StoreId: session?.user?.StoreId || null ,

        ...(initialData ? null : { ProductsIds: selectedProducts.map(item => item.Id) })
      }

      delete formattedData.category
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex justify-between pb-2'>
          <h3 className='text-2x  l font-semibold'>{initialData ? `Container ID #${initialData?.Id || ''}` : 'Create New Container'}</h3>
          <div className='flex gap-2'>
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              onClick={() => {
                reset()
                router.push('/Containers')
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
          headerContent={
            <div className=' w-full  '>
              <div className='flex items-center justify-between w-full  px-3 text-[#303336] text-lg font-medium'>
                Container information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='Name' label='Container Name (EN)' />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='NameForeign' label='Container Name (AR)' />
                </Grid>
                <Grid item xs={12}>
                  <CategoryMultiSelect
                    value={watch('CategoryIds')}
                    onChange={(val: any) => setValue('CategoryIds', val)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomSwitch control={control} label='Container Activation Status' name='Status' color="success" />
                </Grid>
              </Grid>
            </>
          }
        />
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className=' w-full  '>
              <div className='flex items-center justify-between w-full  px-3 text-[#303336] text-lg font-medium'>
                About
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <CustomTextField control={control} label='EN Description' name='About' multiline rows={5} />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} label='AR Description' name='AboutForeign' multiline rows={5} />
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Company Image'
          headerContent={
            <div className=' w-full  '>
              <div>
                <Accordion sx={{ boxShadow: 'none !important', border: 'none', backgroundColor: 'transparent' }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Filter</Typography>
                  </AccordionSummary>
                  <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <Grid item xs={6}>
                      <TextField
                        select
                        fullWidth
                        label='Category'
                        // value={searchCriteria.data.paymentMethodId}
                        onChange={e => {}}
                      >
                        <MenuItem value=''>All</MenuItem>
                        {PaymentTypes.map(type => (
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
                        label='Container'
                        // value={searchCriteria.data.paymentMethodId}
                        onChange={e => {}}
                      >
                        <MenuItem value=''>All</MenuItem>
                        {PaymentTypes.map(type => (
                          <MenuItem key={type.id} value={type.id}>
                            {type.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </div>
              <Divider sx={{ my: 2, background: '#0071BA14' }} />
              <div className='flex items-center justify-between w-full  px-3 mt-4'>
                <Grid item xs={4}>
                  <CustomSearchBar
                    placeholder="Search"
                    value={searchCriteria.Data.searchText}
                    onChange={updateSearchText}
                    fullWidth
                    size="small"
                  />
                </Grid>
                <div className='flex items-center gap-2'>
                  <Button
                    variant='outlined'
                    color='warning'
                    size='small'
                    sx={{
                      fontSize: '18px',
                      fontWeight: '400',
                      borderRadius: '8px',
                      padding: '6px 12px'
                    }}
                  >
                    Export
                  </Button>

                  {/* {isAuthorizedTo(SystemPermissions.UsersCreate) && ( */}
                </div>
                {/* )} */}
              </div>
            </div>
          }
          mainContent={
                         <CustomDataGrid
               className='border-transparent'
               rows={tableData}
               columns={columns}
               checkboxSelection={true}
               pagination={true}
               keepNonExistentRowsSelected={true} // ✅ This keeps selected rows across pages
               rowSelectionModel={selectedProducts.map(product => product.Id)}
               onRowSelectionModelChange={rowSelectionModel => {
                 console.log('Row selection model changed:', rowSelectionModel)
                 const selected = tableData.filter((item: any) => rowSelectionModel.includes(item.Id))

                 const newSelected = selected.filter((item: any) => !selectedProducts.some(u => u.Id === item.Id))

                 const deselectedIds = selectedProducts
                   .filter(product => !rowSelectionModel.includes(product.Id))
                   .map(product => product.Id)

                 setSelectedProducts(prev => [
                   ...prev.filter(product => !deselectedIds.includes(product.Id)),
                   ...newSelected
                 ])
               }}
               onPaginationModelChange={pagination => {
                 setSearchCriteria(prev => ({ ...prev, pageIndex: pagination.page, pageSize: pagination.pageSize }))
               }}
               pageSizeOptions={[10, 20, 50]}
               paginationModel={{
                 page: searchCriteria.pageIndex,
                 pageSize: searchCriteria.pageSize
               }}
               loading={isLoading}
               disableRowSelectionOnClick
               paginationMode='server'
               filterMode='client'
               rowCount={response?.fullCount}
               onCellClick={(param, event) => {
                 event.stopPropagation()
                 event.defaultMuiPrevented = true
                 return
               }}
               autoHeight
               getRowId={row => row.Id}
             />
          }
        />
      </form>
    </>
  )
}

export default ContainerForm
