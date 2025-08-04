'use client'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { formatDate } from '@/utils/date'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Tooltip } from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import useSWR from 'swr'

export default function () {
  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      createdDate: null as null | Date,
      createdBy: null,
      topic: null as null | string
    },
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: response,
    error,
    isLoading
  } = useSWR(apiConfigs.routes.notifications.profile, (url: any) => fetcher.post(url, searchCriteria))

  const columns: GridColDef[] = [
    {
      field: 'body',
      headerName: 'CONTENT',
      flex: 1
    },
    {
      field: 'createDate',
      headerName: 'DATE',
      flex: 1
    },
    {
      field: 'type',
      headerName: 'ACTION',
      flex: 1,
      renderCell: (params: any) => {
        return (
          <>
            <Tooltip title='Show'>
              <Link
                href={
                  params.value === 2
                    ? `/categories/${Number(params.row.referance)}`
                    : params.value === 3
                      ? `/exams/${Number(params.row.referance)}`
                      : params.value === 10
                        ? `/all-transactions/${Number(params.row.referance)}`
                        : params.value === 11
                          ? `/requests/${Number(params.row.referance)}`
                          : '#'
                }
                className='h-[22.5px]'
              >
                <VisibilityOutlinedIcon className='text-[#45C0FE] cursor-pointer mr-1' />
              </Link>
            </Tooltip>
          </>
        )
      }
    }
  ]

  const tableData = useMemo(() => {
    return response?.data.map((item: any) => ({ ...item, date: formatDate(item.createdDate) })) ?? []
  }, [response])

  return (
    <CardContentContainer
      title='Notifications'
      mainContent={
        <DataGrid
          className='border-transparent'
          rows={tableData}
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
          autoHeight
        />
      }
    />
  )
}
