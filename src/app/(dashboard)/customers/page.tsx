'use client'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import SearchIcon from '@mui/icons-material/Search'
import CategoryMultiSelect from '@/@core/components/CustomInputs/CateogryAutoComplete'
import {
  Accordion,
  AccordionSummary,
  Button,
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
  InputAdornment,
  Box 
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import EditIcon from '@mui/icons-material/Edit'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { formatDate } from '@/utils/date'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { toast } from 'react-toastify'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ContainerAutoComplete from '@/@core/components/CustomInputs/ContainerAutoComplete'
import AreasAutoComplete from '@/@core/components/CustomInputs/AreasAutoComplete'
import BlockAutoComplete from '@/@core/components/CustomInputs/BlockAutoComplete'
import GovernoratesMultiSelect from '@/@core/components/CustomInputs/GovernorateAutoComplete'
import CustomDatePickerWithNoControll from '@/@core/components/CustomInputs/DatePicker'
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]
const CategoriesPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const columns: GridColDef[] = [
    { field: 'Id', headerName: 'Customer ID', flex: 1 },
    {
      field: 'Name',
      headerName: 'Customer Name',
      flex: 1,
      renderCell: params => `${params.value} `
    },
    {
      field: 'PhoneNumber',
      headerName: 'PHONE NUMBER',
      flex: 1,
      renderCell: params => {
        const phoneExt = params.row?.PhoneExt || '+965'
        const phone = params.value || 'N/A'
        return `${phoneExt} ${phone}`
      }
    },
    {
      field: 'Governorate',
      headerName: 'Governorate',
      flex: 1,
      renderCell: params => {
        const value = params.value || params.row?.Governorate
        return value?.Name || value?.name || 'N/A'
      }
    },
    {
      field: 'Area',
      headerName: 'Area',
      flex: 1,
      renderCell: params => {
        const value = params.value || params.row?.Area
        return value?.Name || value?.name || 'N/A'
      }
    },
    {
      field: 'Block',
      headerName: 'Block',
      flex: 1,
      renderCell: params => {
        const value = params.value || params.row?.Block
        return value?.Name || value?.name || 'N/A'
      }
    },
    {
      field: 'CreateDate',
      headerName: 'Joining Date',
      flex: 1,
      renderCell: params => {
        const date = params.value || params.row?.CreateDate
        return date ? formatDate(date) : 'N/A'
      }
    },

    {
      field: 'actions',
      headerName: 'ACTIONS',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          <Link href={`/customers/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
          {/* <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.customers.delete(params.row.Id))}
            mutate={mutate}
          /> */}
        </Stack>
      )
    }
  ]
  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
    Status: null,
    SearchText: "",
    JoiningDate: null,
    GovernorateId: null,
    AreaId: null,
    BlockId: null
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate,
    error
  } = useSWR(apiConfigs.routes.customers.filter, url => fetcher.post(url, searchCriteria))

  useEffect(() => {
    if (error) {
      console.error('API Error:', error)
    }
  }, [error])

  // useEffect(() => {
  //   if (response) {
  //     console.log('Full API Response:', response)
  //     if (response.Data && response.Data.length > 0) {
  //       console.log('First customer data:', response.Data[0])
  //       console.log('Available fields:', Object.keys(response.Data[0]))
  //     }
  //   }
  // }, [response])

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.SearchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { ...prev.Data, SearchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response, isAuthorizedTo])
  const updateSearchCriteria = (field: string, value: any) => {
    setSearchCriteria(prev => {
      const newData = { ...prev.Data, [field]: value }
      
      // Clear dependent fields when governorate changes
      if (field === 'GovernorateId') {
        newData.AreaId = null
        newData.BlockId = null
      }
      
      // Clear block when area changes
      if (field === 'AreaId') {
        newData.BlockId = null
      }
      
      return {
        ...prev,
        Data: newData,
        pageIndex: 0
      }
    })
  }
  useEffect(() => {
    mutate()
  }, [searchCriteria])

  // Clear dependent filters when governorate is cleared
  useEffect(() => {
    if (!searchCriteria.Data.GovernorateId) {
      setSearchCriteria(prev => ({
        ...prev,
        Data: {
          ...prev.Data,
          AreaId: null,
          BlockId: null
        }
      }))
    }
  }, [searchCriteria.Data.GovernorateId])

  // Clear block filter when area is cleared
  useEffect(() => {
    if (!searchCriteria.Data.AreaId) {
      setSearchCriteria(prev => ({
        ...prev,
        Data: {
          ...prev.Data,
          BlockId: null
        }
      }))
    }
  }, [searchCriteria.Data.AreaId])

  const handleExport = async () => {
    try {
      const csvResponse = await fetch(apiConfigs.routes.Company.export, {
        method: 'POST',
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ searchText: searchCriteria.Data.SearchText })
      })
      const blob = await csvResponse.blob()

      const url = window.URL.createObjectURL(blob) // Create a temporary URL for download
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'Compines.csv') // Set the download filename
      document.body.appendChild(link)
      link.click() // Simulate a click to trigger download
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      toast.error(`Error exporting data: ${error}`)
    }
  }

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='mb-4'>
          <div className='text-sm text-gray-600 mb-2'>
            <span>Customers List</span>
          </div>
        </div>
      </Grid>
      <CardContentContainer
        // title={
        //   <Stack direction='row' alignItems='center' justifyContent='space-between'>
        //     <span>Compines</span>
        //     <Button variant='outlined' color='warning' size='small' onClick={handleExport}>
        //       <OpenInNewIcon className='text-lg mr-2' />
        //       Export
        //     </Button>
        //   </Stack>
        // }
        headerContent={
          <div className=' w-full  '>
            <div>
              <Accordion sx={{ boxShadow: 'none !important', border: 'none', backgroundColor: 'transparent' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>Filter</Typography>
                </AccordionSummary>
                                 <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   <Grid container spacing={2}>
                     {/* Joining Date (first) */}
                     <Grid item xs={6}>
                       <CustomDatePickerWithNoControll
                         label='Joining Date'
                         onChange={val => updateSearchCriteria('JoiningDate', val ? val.toISOString() : null)}
                       />
                     </Grid>

                                          {/* Governorate (second) */}
                     <Grid item xs={6}>
                       <GovernoratesMultiSelect
                         isMultiSelect={false}
                         value={searchCriteria.Data.GovernorateId ? [searchCriteria.Data.GovernorateId] : []}
                         onChange={ids => updateSearchCriteria('GovernorateId', ids[0] || null)}
                       />
                     </Grid>

                     {/* Area (third) */}
                     <Grid item xs={6}>
                       <AreasAutoComplete
                         value={searchCriteria.Data.AreaId ? [searchCriteria.Data.AreaId] : []}
                         onChange={ids => updateSearchCriteria('AreaId', ids[0] || null)}
                         governorateId={searchCriteria.Data.GovernorateId}
                         isMultiSelect={false}
                       />
                     </Grid>

                     {/* Block (fourth) */}
                     <Grid item xs={6}>
                       <BlockAutoComplete
                         isMultiSelect={false}
                         value={searchCriteria.Data.BlockId ? [searchCriteria.Data.BlockId] : []}
                         onChange={ids => updateSearchCriteria('BlockId', ids[0] || null)}
                         areaId={searchCriteria.Data.AreaId}
                       />
                     </Grid>
                   </Grid>
                                   </AccordionDetails>
               </Accordion>
                               <div className='mt-2 text-xs text-gray-500 px-3'>
                </div>
             </div>
            <Divider sx={{ my: 2, background: '#0071BA14' }} />
            <div className='flex items-center justify-between w-full  px-3 mt-4'>
              <Grid item xs={4}>
                <TextField
                  size='small'
                  fullWidth
                  label='Search'
                  onChange={e => updateSearchText(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-search-line'></i>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <div className='flex items-center gap-2'>
                <Button
                  variant='outlined'
                  color='warning'
                  size='small'
                  onClick={handleExport}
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
            checkboxSelection={false}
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
            filterMode='server'
            disableColumnFilter
            disableColumnSelector
            rowCount={response?.fullCount}
            onCellClick={(param, event) => {
              event.stopPropagation()
              event.defaultMuiPrevented = true
              return
            }}
            autoHeight
            getRowId={row => row.OgUserId || row.Id || row.OgProfileId}
          />
        }
      />
    </Grid>
  )
}

export default CategoriesPage
