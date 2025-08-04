'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import EditIcon from '@mui/icons-material/Edit'
import { Grid, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'

enum PointsTransactionsType {
  IncomeFromRegisteration = 1,
  IncomeFromUpgradeAccount = 2,
  IncomeFromReferral = 3,
  IncomeFromOrder = 4,
  OutcomeFromRedeem = 9
}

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

const PointsEarnMethodsPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 1 },
    {
      field: 'statusNotes',
      headerName: 'STATUS',
      flex: 1,
  
    },
    { field: 'pointsValue', headerName: 'VALUE', flex: 1 },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/points-earn-methods/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link>
          {/* )} */}
          {/* <DeleteConfirmDialog
            isIcon={true}
            onDelete={async () => await fetcher.delete(apiConfigs.routes.pointsEarnMethods.delete(params.row.id))}
            mutate={mutate}
          /> */}
        </Stack>
      )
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
  } = useSWR(apiConfigs.routes.pointsEarnMethods.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({ ...prev, data: { searchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.data || []
  }, [response, isAuthorizedTo])

  useEffect(() => {
    mutate()
  }, [searchCriteria])

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Points Earn Methods'
        headerContent={
          <>
            <Grid item xs={4}>
              <TextField size='small' fullWidth label='Search' onChange={e => updateSearchText(e.target.value)} />
            </Grid>
            {/* {isAuthorizedTo(SystemPermissions.UsersCreate) && ( */}
            {/* <Link href='/points-levels/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Points Level
              </Button>
            </Link> */}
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

export default PointsEarnMethodsPage
