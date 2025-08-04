'use client'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import AddIcon from '@mui/icons-material/Add'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Button, Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import { formatDate } from '@/utils/date'

const CountriesPage = () => {
  const { isAuthorizedTo } = useAuthorization()

  const columns: GridColDef[] = [
    {
      field: 'title',
      headerName: 'TITLE EN',
      flex: 1
    },
    {
      field: 'titleForeign',
      headerName: 'TITLE AR',
      flex: 1
    },
 


    {
      field: 'actions',
      headerName: 'ACTIONS',

      renderCell: params => (
        <div className='space-x-3'>
          {/* {isAuthorizedTo(SystemPermissions.FAQUpdate) && ( */}
          {/* <Link href={`/CouponsCollections/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link> */}
          {/* )} */}
          <Link href={`/CouponsCollections/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.CouponsCollections.delete(params.row.id))}
            mutate={mutate}
          />
        </div>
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
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.CouponsCollections.filter, url => fetcher.post(url, searchCriteria))

  const tableData = useMemo(() => {
    return response?.data || []
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria, mutate])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Coupons Collections'
        headerContent={
          <Stack direction={'row'} spacing={3} alignItems={'center'}>
            <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
            {/* isAuthorizedTo(SystemPermissions.FAQCreate) */}
            { 1&& (
           <Link href='/CouponsCollections/create'>
              <Button fullWidth variant='contained' className='text-nowrap' size='small' type='submit' color='primary'>
                <AddIcon className='text-lg mr-2' />
                Add New Collection
              </Button>
            </Link> 
          )}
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

export default CountriesPage
