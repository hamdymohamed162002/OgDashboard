'use client'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import EditIcon from '@mui/icons-material/Edit'
import { Button, Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import DeleteIcon from '@mui/icons-material/Delete'
import { toast } from 'react-toastify'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'

const AdminUsersPage = () => {
  const { isAuthorizedTo } = useAuthorization()

  const handleDeleteAdmin = async (id: string) => {
    try {
      await fetcher.delete(apiConfigs.routes.users.delete(id))
      mutate()
      toast.success('Admin deleted successfully')
    } catch (error) {
      toast.error('Error deleting admin')
    }
  }

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 1 },
    {
      field: 'firstName',
      headerName: 'FULLNAME',
      flex: 1,
      renderCell: params => `${params.value} ${params.row.lastName}`
    },
    { field: 'email', headerName: 'EMAIL', flex: 1 },
    { field: 'phone', headerName: 'PHONE', flex: 1 },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/admin-users/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.users.delete(params.row.id))}
            mutate={mutate}
          />
        </Stack>
      ),
      flex: 1
    }
  ]

  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      role: 1
    },
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.users.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({
      ...prev,
      data: { ...prev.data, searchText: text },
      pageIndex: prev.pageIndex,
      pageSize: prev.pageSize
    }))
  }

  const tableData = useMemo(() => {
    return (
      response?.data?.map((item: any) => {
        return {
          ...item,
          level: item.playerLevel?.nameEn,
          actions: item
        }
      }) || []
    )
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Admin Users'
        headerContent={
          <>
            <Grid item xs={4}>
              <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
            </Grid>
            {/* {isAuthorizedTo(SystemPermissions.UsersCreate) && ( */}
            <Link href='/admin-users/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Admin User
              </Button>
            </Link>
            {/* )} */}
          </>
        }
        mainContent={
          <DataGrid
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
          />
        }
      />
    </Grid>
  )
}

export default AdminUsersPage
