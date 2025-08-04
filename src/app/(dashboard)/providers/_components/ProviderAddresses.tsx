'use client'
import { useParams } from 'next/navigation'
import AddressesPage from '../../addresses/page'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Tooltip, Grid, TextField, Button, Stack } from '@mui/material'
import { GridColDef, DataGrid } from '@mui/x-data-grid'
import Link from 'next/link'
import { useState, useMemo, useEffect } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'
const ProviderAddresses = () => {
  const { id } = useParams()
  const { isAuthorizedTo } = useAuthorization()

  const handleUpdateAddressStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.addresses.updateStatus(data.id), { status })
      mutate()
      toast.success('Address status updated successfully')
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
      field: 'address',
      headerName: 'ADDRESS',
      flex: 1
    },
    {
      field: 'actions',
      headerName: 'ACTIONS',

      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.FAQUpdate) && ( */}
          <Link href={`/ProviderAddress/edit/${id}?Address=${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          <Tooltip title='Delete'>
            <span>
              <DeleteConfirmDialog
                isIcon={true}
                onDelete={async () => await fetcher.delete(apiConfigs.routes.addresses.delete(params.row.id))}
                mutate={mutate}
              />
            </span>
          </Tooltip>
          {params.row.status === 0 ? (
            <Tooltip title='Activate'>
              <VisibilityOutlinedIcon
                color='info'
                className='cursor-pointer'
                onClick={() => handleUpdateAddressStatus(params.row, 1)}
              />
            </Tooltip>
          ) : (
            <Tooltip title='Deactivate'>
              <VisibilityOffOutlinedIcon
                color='error'
                className='cursor-pointer'
                onClick={() => handleUpdateAddressStatus(params.row, 0)}
              />
            </Tooltip>
          )}
        </Stack>
      ),

      flex: 1
    }
  ]

  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: ''
    },
    pageIndex: 0,
    pageSize: 10
  })

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({
      ...prev,
      data: { ...prev.data, searchText: text },
      pageIndex: prev.pageIndex,
      pageSize: prev.pageSize
    }))
  }

  const { data: response, isLoading, mutate } = useSWR(apiConfigs.routes.addresses.ProviderAddresses(id as string), fetcher.get)

  const tableData = useMemo(() => {
    return response?.data || []
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria, mutate])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Addresses'
        headerContent={
          <Stack direction={'row'} spacing={3} alignItems={'center'}>
            <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />

            {/* {isAuthorizedTo(SystemPermissions.FAQCreate) && ( */}
            <Link href={`/ProviderAddress/create/${id}`}>
              <Button fullWidth variant='contained' className='text-nowrap' size='small' type='submit' color='primary'>
                Add New Address
              </Button>
            </Link>
            {/* )} */}
          </Stack>
        }
        mainContent={
          <DataGrid
            className='border-transparent'
            rows={tableData}
            columns={columns}
            checkboxSelection={false}
            pagination={true}
            pageSizeOptions={[10, 20, 50]}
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
          />
        }
      />
    </Grid>
  )
}

export default ProviderAddresses
