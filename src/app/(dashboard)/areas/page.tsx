'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import { Button, Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import {
  Accordion,
  AccordionSummary,

  Card,
  CardHeader,


  Typography,
  AccordionDetails,
  Divider,
  MenuItem,
  InputAdornment
} from '@mui/material'
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]
const AreasPage = () => {
  const { isAuthorizedTo } = useAuthorization()

  const handleUpdateAreaStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.areas.updateStatus(data.id), { status })
      mutate()
      toast.success('Area status updated successfully')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  const columns: GridColDef[] = [
    {
      field: 'Name',
      headerName: 'Name En ',
      flex: 1
    },
    { field: 'NameForeign', headerName: 'Name Ar', flex: 1 },
    {
      field: 'actions',
      headerName: 'ACTIONS',

      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.FAQUpdate) && ( */}
          <Link href={`/areas/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          <Tooltip title='Delete'>
            <span>
              <DeleteConfirmDialog
                isIcon={true}
                onDelete={async () => await fetcher.delete(apiConfigs.routes.areas.delete(params.row.id))}
                mutate={mutate}
              />
            </span>
          </Tooltip>
          {params.row.status === 0 ? (
            <Tooltip title='Activate'>
              <VisibilityOutlinedIcon
                color='info'
                className='cursor-pointer'
                onClick={() => handleUpdateAreaStatus(params.row, 1)}
              />
            </Tooltip>
          ) : (
            <Tooltip title='Deactivate'>
              <VisibilityOffOutlinedIcon
                color='error'
                className='cursor-pointer'
                onClick={() => handleUpdateAreaStatus(params.row, 0)}
              />
            </Tooltip>
          )}
        </Stack>
      ),

      flex: 1
    }
  ]

  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
      searchText: ''
    },
    pageIndex: 0,
    pageSize: 10
  })

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { searchText: text }, pageIndex: 0 }))
  }

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.areas.filter, url => fetcher.post(url, searchCriteria))

  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria, mutate])

  return (
    <Grid container spacing={2}>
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
                  <Grid item xs={12}>
                    <TextField
                      select
                      fullWidth
                      label='Status'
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
                <TextField
                  size='small'
                  fullWidth
                  label='Search'
                  onChange={e => updateSearchText(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                  <i className="ri-search-line"></i>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <div className='flex items-center gap-2'>
                <Link href='/areas/create'>
                  <Button
                    variant='contained'
                    color='primary'
                    size='small'
                    sx={{
                      fontSize: '18px',
                      fontWeight: '400',
                      borderRadius: '8px',
                      padding: '6px 16px'
                    }}
                  >
                    Create area
                  </Button>
                </Link>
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
              getRowId={(row) => row.Id}
          />
        }
      />
    </Grid>
  )
}

export default AreasPage
