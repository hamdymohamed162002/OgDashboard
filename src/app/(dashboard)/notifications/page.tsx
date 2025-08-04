'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import AddIcon from '@mui/icons-material/Add'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Button, Stack, Tooltip } from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { toast } from 'react-toastify'
import EditIcon from '@mui/icons-material/Edit'
import {Refresh} from '@mui/icons-material'
import axiosInstance from '@/@core/utils/axiosInstance'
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
  } = useSWR(apiConfigs.routes.notifications.filter, url => fetcher.post(url, searchCriteria))

  const handleUpdateNotificationStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.notifications.updateStatus(data.id), { status })
      mutate()
      toast.success('Notification status updated successfully')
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
      field: 'title',
      headerName: 'Notification title',
      headerAlign: 'center',
      flex: 1,
      renderCell: (params: any) => (
       <>
       {params.row.title}</>
      )
    },
    {
      field: 'body',
      headerName: 'Notification Body',
      headerAlign: 'center',
      flex: 1,
      renderCell: (params: any) => (
       <>
       {params.row.body}</>
      )
    },
    {
      field: 'messageType',
      headerName: 'TYPE',
      renderCell: params =>
        params.value === 1 ? 'Category' : params.value === 2 ? 'Service' : params.value === 3? 'ContactUs' :  params.value === 4? 'External' :  params.value === 5? 'Order' : '',
      flex: 1
    },
    // {
    //   field: 'status',
    //   headerName: 'STATUS',
    //   renderCell: params => (params.value === 1 ? 'Active' : 'Inactive'),
    //   flex: 1
    // },
    {
      field: 'action',
      headerName: 'ACTION',
      flex: 1,
      renderCell: (params: any) => {
        console.log(params)
        return (
          <Stack direction={'row'} gap={2}>
            {/* {isAuthorizedTo(SystemPermissions.BannersUpdate) && ( */}
            <Tooltip title='Resend'>
              <div onClick={()=>{
                axiosInstance.post(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/Notifications/${params?.id}/Resend`).then((response) => {
                  toast.success('Notification Resent Successfully')
                  mutate()
                }
                ).catch((error) => {
                  toast.error('Error Resending Notification')
                })
              }} className='h-[22.5px] cursor-pointer'>
                <Refresh color='warning' />
              </div>
            </Tooltip>
            {/* )} */}
        
          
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
      title='Notifications'
      headerContent={
        // isAuthorizedTo(SystemPermissions.BannersCreate) && (
        <Link href='/notifications/create'>
          <Button variant='contained'>
            <AddIcon /> Add Notification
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
