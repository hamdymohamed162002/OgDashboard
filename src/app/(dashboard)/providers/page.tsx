'use client'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Card, CardHeader, Grid, Stack, TextField, Tooltip } from '@mui/material'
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
import { useSession } from 'next-auth/react'

const ProvidersPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const {data:session}=useSession()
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
    { field: 'createDate', headerName: 'CREATE DATE', flex: 1, renderCell: params => formatDate(params.value) },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/providers/${params.row?.id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
          <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.providers.delete(params.row.id))}
            mutate={mutate}
          />
        </Stack>
      )
    }
  ]
  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      companyId:session?.user?.companyId
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.providers.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { ...prev.data, searchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.data || []
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  const handleExport = async () => {
    try {
      const csvResponse = await fetch(apiConfigs.routes.providers.export, {
        method: 'POST',
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ searchText: searchCriteria.data.searchText })
      })
      const blob = await csvResponse.blob()

      const url = window.URL.createObjectURL(blob) // Create a temporary URL for download
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'providers.csv') // Set the download filename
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
      <CardContentContainer
        title='Providers'
        headerContent={
          <>
            <Button variant='outlined' color='warning' size='small' onClick={handleExport}>
              <OpenInNewIcon className='text-lg mr-2' />
              Export
            </Button>
            <Grid item xs={4}>
              <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
            </Grid>
            {/* {isAuthorizedTo(SystemPermissions.UsersCreate) && ( */}
            <Link href='/providers/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Provider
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

export default ProvidersPage
