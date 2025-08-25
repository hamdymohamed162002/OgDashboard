'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import {
  Accordion,
  AccordionSummary,
  Button,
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
import { GridColDef } from '@mui/x-data-grid'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import { toast } from 'react-toastify'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CustomDatePickerWithNoControll from '@/@core/components/CustomInputs/DatePicker'
import { formatDate } from '@/utils/date'

const StoreStatuses = [
  { name: 'Active', id: true },
  { name: 'Inactive', id: false }
]

const StoresPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const columns: GridColDef[] = [
    { field: 'Id', headerName: 'STORE ID', flex: 1 },
    {
      field: 'Name',
      headerName: 'STORE NAME',
      flex: 1,
      renderCell: params => `${params.value} `
    },
    {
      field: 'CreateDate',
      headerName: 'CREATION DATE',
      flex: 1,
      renderCell: params => {
        const date = params.value || params.row?.CreateDate
        return date ? formatDate(date) : 'N/A'
      }
    },
   { field: 'Status', headerName: 'STATUS', flex: 1, renderCell: params => params.value ? <div className='bg-[#56CA0029] py-1 px-3 rounded-full text-[#56CA00] '>Active</div> : <div className='bg-[#E0E0E0] py-1 px-3 rounded-full text-[#8a8d93]'>Inactive</div> },

    {
      field: 'actions',
      headerName: 'ACTION',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/stores/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
          {/* <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.Stores.delete(params.row.id))}
            mutate={mutate}
          /> */}
        </Stack>
      )
    }
  ]
  const [searchCriteria, setSearchCriteria] = useState<{
    Data: {
      searchText: string
      CreationDate: string | null
      Status: boolean | null
    }
    pageIndex: number
    pageSize: number
  }>({
    Data: {
      searchText: '',
      CreationDate: null,
      Status: null
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.Stores.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { ...prev.Data, searchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response, isAuthorizedTo])
  const updateSearchCriteria = (field: string, value: any) => {
    setSearchCriteria(prev => ({
      ...prev,
      Data: {
        ...prev.Data,
        [field]: field === 'Status' && value !== null ? value === 'true' : value
      },
      pageIndex: 0
    }))
  }
  useEffect(() => {
    mutate()
  }, [searchCriteria])

  const handleExport = async () => {
    try {
      const csvResponse = await fetch(apiConfigs.routes.Company.export, {
        method: 'POST',
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ searchText: searchCriteria.Data.searchText })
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
            <span>Stores List</span>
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
                  <Typography>Filters</Typography>
                </AccordionSummary>
                <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Grid container spacing={2}>
                    {/* Creation Date (first) */}
                    <Grid item xs={6}>
                      <CustomDatePickerWithNoControll
                        label='Creation Date'
                        onChange={val => updateSearchCriteria('CreationDate', val ? val.toISOString() : null)}
                      />
                    </Grid>

                    {/* Status (second) */}
                    <Grid item xs={6}>
                      <TextField 
                        select 
                        fullWidth 
                        label='Status' 
                        value={searchCriteria.Data.Status !== null ? searchCriteria.Data.Status.toString() : ''}
                        onChange={(e) => updateSearchCriteria('Status', e.target.value === '' ? null : e.target.value)}
                      >
                        <MenuItem value=''>All</MenuItem>
                        {StoreStatuses.map(type => (
                          <MenuItem key={type.id.toString()} value={type.id.toString()}>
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
            <div className='flex flex-col md:flex-row items-start md:items-center justify-between w-full px-3 mt-4 gap-3'>
              <Grid item xs={12} md={4} sx={{ width: '100%' }}>
                <CustomSearchBar
                  placeholder="Search"
                  value={searchCriteria.Data.searchText}
                  onChange={updateSearchText}
                  fullWidth
                  size="small"
                />
              </Grid>
              <div className='flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end'>
                <Link href='/stores/create'>
                  <Button
                    variant='contained'
                    color='primary'
                    size='small'
                    sx={{
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      borderRadius: '6px',
                      padding: '4px 12px',
                      height: '32px',
                      minWidth: 'auto'
                    }}
                  >
                    Add New Store
                  </Button>
                </Link>
                <Button
                  variant='outlined'
                  color='warning'
                  size='small'
                  onClick={handleExport}
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    borderRadius: '6px',
                    padding: '4px 12px',
                    height: '32px',
                    minWidth: 'auto'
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
    </Grid>
  )
}

export default StoresPage
