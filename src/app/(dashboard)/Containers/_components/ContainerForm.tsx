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
      flex: 1.5,
      renderCell: params => (
        <div className="flex items-center gap-3">
          {params.row.Images && params.row.Images.length > 0 ? (
            <img 
              src={params.row.Images[0]} 
              alt="Product" 
              style={{ 
                width: '40px', 
                height: '40px', 
                objectFit: 'cover', 
                borderRadius: '4px' 
              }} 
            />
          ) : (
            <div 
              style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: '#f5f5f5',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
                fontSize: '12px'
              }}
            >
              No Img
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-medium">{params.value || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      field: 'NameForeign',
      headerName: 'PRODUCT NAME (AR)',
      flex: 1,
      renderCell: params => params.value || 'N/A'
    },
    {
      field: 'Container',
      headerName: 'CONTAINER NAME',
      flex: 1,
      renderCell: params => `${params.value?.Name || 'N/A'}`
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
          <div className='bg-[#56CA0029] py-1 px-3 rounded-full text-[#56CA00] '>Active</div>
        ) : (
          <div className='bg-[#E0E0E0] py-1 px-3 rounded-full text-[#8a8d93]'>Inactive</div>
        )
    },
    {
      field: 'actions',
      headerName: 'ACTION',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/products/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
        </Stack>
      )
    }
  ]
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
      }

      delete formattedData.category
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
          <h3 className='text-xl md:text-2xl font-semibold'>{initialData ? `Container ID #${initialData?.Id || ''}` : 'Create New Container'}</h3>
          <div className='flex gap-2 flex-wrap'>
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              onClick={() => {
                reset()
                router.push('/containers')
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
                Container information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='Name' label='Container Name (EN)' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='NameForeign' label='Container Name (AR)' />
                </Grid>
                <Grid item xs={12}>
                  <CategoryMultiSelect
                    value={watch('CategoryIds')}
                    onChange={(val: any) => setValue('CategoryIds', val)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomSwitch control={control} label='Container Activation Status' name='Status' color="success" />
                </Grid>
              </Grid>
            </>
          }
        />
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                About
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} label='EN Description' name='About' multiline rows={5} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} label='AR Description' name='AboutForeign' multiline rows={5} />
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Company Image'
          headerContent={
            <div className='w-full'>
              <div>
                <Accordion sx={{ boxShadow: 'none !important', border: 'none', backgroundColor: 'transparent' }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Filter</Typography>
                  </AccordionSummary>
                  <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <Grid container spacing={1}>
                      <Grid item xs={12} sm={6}>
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
                      <Grid item xs={12} sm={6}>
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
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </div>
              <Divider sx={{ my: 2, background: '#0071BA14' }} />
              <div className='flex flex-col md:flex-row items-start md:items-center justify-between w-full pl-6 mt-4 gap-3'>
                <Grid item xs={12} md={6} sx={{ width: 'auto', minWidth: '200px' }}>
                  <CustomSearchBar
                    placeholder="Search"
                    value={searchCriteria.Data.searchText}
                    onChange={updateSearchText}
                    size="small"
                    className="mobile-search-bar"
                  />
                </Grid>
                <div className='flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end'>
                  <Link href='/products/create'>
                    <Button
                      variant='contained'
                      color='primary'
                      size='small'
                      onClick={() => router.push('/products/create')}
                      sx={{
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        borderRadius: '6px',
                        padding: '4px 12px',
                        height: '32px',
                        minWidth: 'auto',
                        '@media (max-width: 768px)': {
                          fontSize: '0.75rem',
                          padding: '2px 8px',
                          height: '28px'
                        }
                      }}
                    >
                      Add Product
                    </Button>
                  </Link>
                  <Button
                    variant='outlined'
                    color='warning'
                    size='small'
                    sx={{
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      borderRadius: '6px',
                      padding: '4px 12px',
                      height: '32px',
                      minWidth: 'auto',
                      '@media (max-width: 768px)': {
                        fontSize: '0.75rem',
                        padding: '2px 8px',
                        height: '28px'
                      }
                    }}
                  >
                    Export
                  </Button>
                </div>
              </div>
            </div>
          }
          mainContent={
            <CustomDataGrid
              className='border-transparent'
              rows={tableData}
              columns={columns}
              pagination={true}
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
