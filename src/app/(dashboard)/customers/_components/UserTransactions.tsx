'use client'
import { useParams } from 'next/navigation'
import TransactionsPage from '../../transactions/page'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Grid, TextField } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import { useState, useEffect } from 'react'
import useSWR from 'swr'

const UserTransactions = () => {
  const { id } = useParams()
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.transactions.filter, url => fetcher.post(url, searchCriteria))

  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      customerId: +id
    },
    pageIndex: 0,
    pageSize: 10
  })
  useEffect(() => {
    return () => {
      response.data=[]
    }
  },[
    isLoading,response?.data
  ])
  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({
      ...prev,
      data: { ...prev.data, searchText: text },
      pageIndex: prev.pageIndex,
      pageSize: prev.pageSize
    }))
  }

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1 },
    { field: 'orderId', headerName: 'ORDER NUMBER', flex: 1 },
    { field: 'payment', headerName: 'PAYMENT METHOD', flex: 1,
      valueGetter: (params: any) => params.row?.paymentMethod?.nameEn
     },
    { field: 'fee', headerName: 'AMOUNT', flex: 1 },
    { field: 'status', headerName: 'STATUS', flex: 1 },
    { field: 'paymentReferenceNumber', headerName: 'TRACK ID', flex: 1 }
  ]

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Transactions'
        headerContent={
          <Grid item xs={4}>
            <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
          </Grid>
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

export default UserTransactions
