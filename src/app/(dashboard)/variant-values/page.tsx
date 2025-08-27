'use client'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import SearchIcon from '@mui/icons-material/Search'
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
  InputAdornment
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
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
const StatusType = [
  { name: 'inActive', id: 0 },
  { name: 'Active', id: 1 }
]

  const uiOptions = [
    {
      id: 'radio',
      title: 'Radio Buttons',
      description: 'Select one option from a list of choices',

      type: 1
    },
    {
      id: 'icon',
      title: 'Button With Icon',
      description: 'Buttons with icon or Photo',

      type: 2
    },
    {
      id: 'button',
      title: 'Button',
      description: 'Buttons',

      type: 3
    },
    {
      id: 'dropdown',
      title: 'Dropdown List',
      description: 'Compact dropdown menu for selection',

      type: 4
    },
    {
      id: 'swatch',
      title: 'Color Swatch',
      description: 'Visual color selection',

      type: 5
    }
  ]
const VariantValuesPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const columns: GridColDef[] = [
    {
      field: 'Id',
      headerName: 'VARIANT VALUE ID',
      flex: 1,
      filterable: true
    },
    {
      field: 'Name',
      headerName: 'VARIANT TYPE VALUE (EN)',
      flex: 1,
      renderCell: params => params.value || 'N/A',
      filterable: true
    },
    {
      field: 'NameForeign',
      headerName: 'VARIANT TYPE VALUE (AR)',
      flex: 1,
      renderCell: params => params.value || 'N/A',
      filterable: true
    },
    {
      field: 'VariantType',
      headerName: 'VARIANT TYPE',
      flex: 1,
      renderCell: params => {
        const variantType = params.row.Variant?.Type;
        if (!variantType) return 'N/A';

        switch (variantType) {
          case 1: return 'Radio Buttons';
          case 2: return 'Button With Icon';
          case 3: return 'Button';
          case 4: return 'Dropdown List';
          case 5: return 'Color Swatch';
          default: return `Unknown (${variantType})`;
        }
      },
      filterable: true
    },
    {
      field: 'Status',
      headerName: 'Status',
      flex: 1,
      renderCell: params => params.value ? <div className='bg-[#56CA0029] py-1 px-3 rounded-full text-[#56CA00] '>Active</div> : <div className='bg-[#E0E0E0] py-1 px-3 rounded-full text-[#8a8d93]'>Inactive</div>,
      filterable: true
    },
    {
      field: 'actions',
      headerName: 'ACTION',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/variant-values/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
        </Stack>
      )
    }
  ]
  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
      searchText: '',
      Status: null,
      VariantId: null
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.VariantValues.filter, url => fetcher.post(url, searchCriteria))

    const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { ...prev.Data, searchText: text }, pageIndex: 0 }))
  }
 const updateSearchCriteria = (field: string, value: any) => {
    setSearchCriteria(prev => ({
      ...prev,
      Data: {
        ...prev.Data,
        [field]: value
      },
      pageIndex: 0
    }))
  }
  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response, isAuthorizedTo])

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
            <span>Variant Values List</span>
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
                <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Grid container spacing={1.5}>
                      <Grid item xs={6} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label='Type'
                        value={searchCriteria.Data.VariantId || ''}
                        onChange={(event) => {
                          updateSearchCriteria('VariantId', event.target.value === '' ? null : Number(event.target.value))
                        }}
                      >
                        <MenuItem value=''>All</MenuItem>
                        {uiOptions.map(type => (
                          <MenuItem key={type.type} value={type.type}>
                            {type.title}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={6} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label='Status'
                        value={searchCriteria.Data.Status || ''}
                        onChange={(event) => {
                          updateSearchCriteria('Status', event.target.value === '' ? null : Number(event.target.value))
                        }}
                      >
                        <MenuItem value=''>All</MenuItem>
                        {StatusType.map(type => (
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
                <Link href='/variant-values/create'>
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
             Create Variant Value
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

export default VariantValuesPage
