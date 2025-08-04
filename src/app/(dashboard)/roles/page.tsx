'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import EditIcon from '@mui/icons-material/Edit'
import { Button, Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'

const UsersPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 1 },
    { field: 'name', headerName: 'TITLE EN', flex: 1 },
    { field: 'nameForeign', headerName: 'TITLE AR', flex: 1 },

    { field: 'permissions', headerName: '# PERMISSION', flex: 1, renderCell: (params: any) => params.value.length },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      renderCell: params => (
        <Stack direction='row' gap={2}>
          <Link href={`/roles/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.roles.delete(params.row.id))}
            mutate={mutate}
          />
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
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.roles.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Roles'
        headerContent={
          <>
            <Grid item xs={4}>
              <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
            </Grid>
            <Link href='/roles/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Role
              </Button>
            </Link>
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

export default UsersPage
