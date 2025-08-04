'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Button, Stack, Tooltip } from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'

export default function () {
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
  } = useSWR(apiConfigs.routes.ads.filter, url => fetcher.post(url, searchCriteria))

  const handleUpdateAdStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.ads.updateStatus(data.id), { status })
      mutate()
      toast.success('Ad status updated successfully')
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
      field: 'imageUrl',
      headerName: 'AD',
      headerAlign: 'center',
      flex: 1,
      renderCell: (params: any) => (
        <Image
          unoptimized
          width={150}
          height={100}
          src={params.value}
          alt={params.row.title}
          className='object-scale-down max-h-full drop-shadow-md rounded-md m-auto'
        />
      )
    },
    {
      field: 'type',
      headerName: 'TYPE',
      renderCell: params =>
        // params.value === 1 ? 'Service' : '',
        params.value === 1 ? 'Category' : params.value === 2 ? 'Service' : params.value ===4 ? 'External' :params.value ===5 ? 'Order ' : 'ContactUs ',
      flex: 1
    },
    {
      field: 'status',
      headerName: 'STATUS',
      renderCell: params => (params.value === 1 ? 'Active' : 'Inactive'),
      flex: 1
    },
    {
      field: 'action',
      headerName: 'ACTION',
      flex: 1,
      renderCell: (params: any) => {
        return (
          <Stack direction={'row'} gap={2}>
            {/* {isAuthorizedTo(SystemPermissions.BannersUpdate) && ( */}
            <Tooltip title='Edit'>
              <Link href={`/ads/${params.row?.id}`} className='h-[22.5px]'>
                <EditIcon color='warning' />
              </Link>
            </Tooltip>
            {/* )} */}
            <Tooltip title='Delete'>
              <span>
                <DeleteConfirmDialog
                  isIcon={true}
                  onDelete={async () => await fetcher.delete(apiConfigs.routes.ads.delete(params.row.id))}
                  mutate={mutate}
                />
              </span>
            </Tooltip>
            {params.row.status === 0 ? (
              <Tooltip title='Activate'>
                <VisibilityOutlinedIcon
                  color='info'
                  className='cursor-pointer'
                  onClick={() => handleUpdateAdStatus(params.row, 1)}
                />
              </Tooltip>
            ) : (
              <Tooltip title='Deactivate'>
                <VisibilityOffOutlinedIcon
                  color='error'
                  className='cursor-pointer'
                  onClick={() => handleUpdateAdStatus(params.row, 0)}
                />
              </Tooltip>
            )}
          </Stack>
        )
      }
    }
  ]

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  return (
    <CardContentContainer
      title='Ads'
      headerContent={
        // isAuthorizedTo(SystemPermissions.BannersCreate) && (
        <Link href='/ads/create'>
          <Button variant='contained'>
            <AddIcon /> Add Ad
          </Button>
        </Link>
        // )
      }
      mainContent={
        <DataGrid
          className='border-transparent'
          rows={response?.data || []}
          columns={columns}
          checkboxSelection={false}
          loading={isLoading}
          paginationMode='server'
          onPaginationModelChange={(pagination: { page: number; pageSize: number }) => {
            setSearchCriteria(prev => ({ ...prev, pageIndex: pagination.page, pageSize: pagination.pageSize }))
          }}
          pagination={true}
          pageSizeOptions={[10, 20, 50]}
          paginationModel={{
            page: searchCriteria.pageIndex,
            pageSize: searchCriteria.pageSize
          }}
          rowCount={response?.fullCount}
          disableRowSelectionOnClick
          disableColumnFilter
          disableColumnSelector
          onCellClick={(param, event) => {
            event.stopPropagation()
            event.defaultMuiPrevented = true
            return
          }}
          density='comfortable'
          autoHeight
        />
      }
    />
  )
}
