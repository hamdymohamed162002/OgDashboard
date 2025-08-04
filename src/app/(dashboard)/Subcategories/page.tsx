'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { formatDate } from '@/utils/date'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Button, Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'

const ServicesPage = () => {
  const { isAuthorizedTo } = useAuthorization()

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
  } = useSWR(apiConfigs.routes.Subcategories.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  const handleUpdateCategoryStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.categories.updateStatus(data.id), { status })
      mutate()
      toast.success('Category status updated successfully')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 1 },
    // {
    //   field: 'imageUrl',
    //   headerName: 'Image',
    //   flex: 1,
    //   renderCell: (params: any) => <Avatar src={params.value} />
    // },
    { field: 'name', headerName: 'NAME', flex: 1 },
    { field: 'createDate', headerName: 'CREATE DATE', flex: 1, renderCell: params => formatDate(params.value) },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/Subcategories/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          {/* <Tooltip title='Delete'>
            <DeleteIcon color='error' className='cursor-pointer' onClick={() => handleDeleteCategory(params.row?.id)} />
          </Tooltip> */}
          <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.categories.delete(params.row.id))}
            mutate={mutate}
          />
          {params.row.status === 0 ? (
            <Tooltip title='Activate'>
              <VisibilityOutlinedIcon
                color='info'
                className='cursor-pointer'
                onClick={() => handleUpdateCategoryStatus(params.row, 1)}
              />
            </Tooltip>
          ) : (
            <Tooltip title='Deactivate'>
              <VisibilityOffOutlinedIcon
                color='error'
                className='cursor-pointer'
                onClick={() => handleUpdateCategoryStatus(params.row, 0)}
              />
            </Tooltip>
          )}
        </Stack>
      )
    }
  ]

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  return (
    <Grid container spacing={2} xs={12}>
      <CardContentContainer
        title='Sub Categories'
        headerContent={
          <>
            <Grid item xs={4}>
              <TextField
                size='small'
                fullWidth
                label='Search'
                variant='outlined'
                onChange={e => updateSearchText(e.target.value)}
              />
            </Grid>
            {/* {isAuthorizedTo(SystemPermissions.CategoriesCreate) && */}
            <Link href='/Subcategories/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Category
              </Button>
            </Link>
            {/* } */}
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

export default ServicesPage
