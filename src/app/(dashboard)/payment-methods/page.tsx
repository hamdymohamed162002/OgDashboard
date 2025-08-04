'use client'
// ** React Imports
import { useState, useEffect, forwardRef } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import Tooltip from '@mui/material/Tooltip'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { DataGrid } from '@mui/x-data-grid'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { useRouter } from 'next/navigation'
import { Avatar, Button, TextField } from '@mui/material'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import Link from 'next/link'
import EditIcon from '@mui/icons-material/Edit'
import { toast } from 'react-toastify'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
const defaultColumns = [
  {
    flex: 0,
    field: 'id',
    minWidth: 90,
    headerName: 'Id',
    renderCell: (params: any) => (
      <Typography noWrap variant='body2' sx={{ color: 'text.primary', fontWeight: 600 }}>
        {params.value}
      </Typography>
    )
  },
  {
    flex: 0.1,
    minWidth: 90,
    maxWidth: 100,
    field: 'logo',
    headerName: 'Logo',
    renderCell: (params: any) => <Avatar src={params.value} />
  },
  {
    flex: 0.1,
    minWidth: 90,
    field: 'nameEn',
    headerName: 'Name',
    renderCell: (params: any) => <Typography variant='body2'>{params.value}</Typography>
  }
]

const PaymentMethods = () => {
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
  } = useSWR(apiConfigs.routes.paymentMethods.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }
  const handleUpdateMethodStatus = async (data: any, status: number) => {
 
    try {
      await fetcher.put(apiConfigs.routes.paymentMethods.ChangeStatus(data.id), {  status })
      mutate()
      toast.success('Payment Method status updated successfully')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  useEffect(() => {
    mutate()
  }, [searchCriteria])

  const columns = [
    ...defaultColumns,
    {
      flex: 0,
      minWidth: 130,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: (params: any) => (
        <Box sx={{ display: 'flex', alignItems: 'center',gap:'10px' }}>
            <Link href={`/payment-methods/${params.row?.id}`}>
            <Tooltip title='Show'>
            <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {params.row.status === 0 ? (
            <Tooltip title='Activate'>
              <VisibilityOutlinedIcon
                color='info'
                className='cursor-pointer'
                onClick={() => handleUpdateMethodStatus(params.row, 1)}
              />
            </Tooltip>
          ) : (
            <Tooltip title='Deactivate'>
              <VisibilityOffOutlinedIcon
                color='error'
                className='cursor-pointer'
                onClick={() => handleUpdateMethodStatus(params.row, 0)}
              />
            </Tooltip>
          )}
        </Box>
      )
    }
  ]

  return (
    <>
      <Grid container spacing={6}>
        <CardContentContainer
          title='Payment Methods'
          headerContent={
            <>
              <Grid item xs={4}>
                <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
              </Grid>
            </>
          }
          mainContent={
            <DataGrid
              className='border-transparent'
              rows={response?.data || []}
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
              rowCount={response?.fullCount}
              disableRowSelectionOnClick
              paginationMode='server'
              filterMode='server'
              disableColumnFilter
              disableColumnSelector
              onCellClick={(param, event) => {
                event.stopPropagation()
                event.defaultMuiPrevented = true
                return
              }}
              autoHeight
            />
          }
        />
      </Grid>
    </>
  )
}

export default PaymentMethods
