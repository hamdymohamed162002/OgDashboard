'use client'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Grid, TextField } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import { NextPage } from 'next'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import useSWR from 'swr'

enum PointsTransactionsType {
  IncomeFromRegisteration = 1,
  IncomeFromUpgradeAccount = 2,
  IncomeFromReferral = 3,
  IncomeFromOrder = 4,
  OutcomeFromRedeem = 9
}

const UserPointsTransactionsPage = () => {
  const getStatusLabel = (status: number): string => {
    switch (status) {
      case PointsTransactionsType.IncomeFromRegisteration:
        return 'Income From Registeration'
      case PointsTransactionsType.IncomeFromUpgradeAccount:
        return 'Income From Upgrade Account'
      case PointsTransactionsType.IncomeFromReferral:
        return 'Income From Referral'
      case PointsTransactionsType.IncomeFromOrder:
        return 'Income From Order'
      case PointsTransactionsType.OutcomeFromRedeem:
        return 'Outcome From Redeem'
      default:
        return 'Unknown'
    }
  }

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.pointsTransactions.filter, url => fetcher.post(url, searchCriteria))

  const { id } = useParams()

  useEffect(() => {
    return () => {
      response.data=[]
    }
  },[
    isLoading,response?.data
  ])
  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      customerId: +id
    },
    pageIndex: 0,
    pageSize: 10
  })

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
    // { field: 'item', headerName: 'ITEM', flex: 1 },

    { field: 'value', headerName: 'value', flex: 1, renderCell: (params: any) => `${params.value} ` },
    { field: 'status', headerName: 'Type', flex: 1, renderCell: (params: any) => getStatusLabel(params.value) }
  ]

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Points Transactions'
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

export default UserPointsTransactionsPage
