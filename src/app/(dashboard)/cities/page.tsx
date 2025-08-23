'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import { Button, Grid, Stack, Tooltip } from '@mui/material'
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'

const CitiesPage = () => {
  const { isAuthorizedTo } = useAuthorization()

  const handleUpdateCityStatus = async (data: any, status: number) => {
    console.log(data, status)
    try {
      await fetcher.put(apiConfigs.routes.cities.updateStatus(data.id), {  status })
      mutate()
      toast.success('City status updated successfully')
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
      field: 'name',
      headerName: 'Name En',
      flex: 1
    },
    { field: 'nameForeign', headerName: 'Name Ar', flex: 1 },
    {
      field: 'actions',
      headerName: 'ACTIONS',

      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.FAQUpdate) && ( */}
          <Link href={`/cities/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          <Tooltip title='Delete'>
            <span>
              <DeleteConfirmDialog
                isIcon={true}
                onDelete={async () => await fetcher.delete(apiConfigs.routes.cities.delete(params.row.id))}
                mutate={mutate}
              />
            </span>
          </Tooltip>
          {params.row.status === 0 ? (
            <Tooltip title='Activate'>
              <VisibilityOutlinedIcon
                color='info'
                className='cursor-pointer'
                onClick={() => handleUpdateCityStatus(params.row, 1)}
              />
            </Tooltip>
          ) : (
            <Tooltip title='Deactivate'>
              <VisibilityOffOutlinedIcon
                color='error'
                className='cursor-pointer'
                onClick={() => handleUpdateCityStatus(params.row, 0)}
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
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.cities.filter, url => fetcher.post(url, searchCriteria))

  useEffect(() => {
    mutate()
  }, [searchCriteria, mutate])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Cities'
        headerContent={
          <Stack direction={'row'} spacing={3} alignItems={'center'}>
            <CustomSearchBar
              placeholder="Search"
              value={searchCriteria.data.searchText}
              onChange={updateSearchText}
              size="small"
            />

            {/* {isAuthorizedTo(SystemPermissions.FAQCreate) && ( */}
            <Link href='/cities/create'>
              <Button fullWidth variant='contained' className='text-nowrap' size='small' type='submit' color='primary'>
                <AddIcon className='text-lg mr-2' />
                Add New City
              </Button>
            </Link>
            {/* )} */}
          </Stack>
        }
        mainContent={
          <DataGrid
            className='border-transparent'
            rows={response?.data || []}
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

export default CitiesPage
