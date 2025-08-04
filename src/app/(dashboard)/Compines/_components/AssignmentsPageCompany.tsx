'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import EditIcon from '@mui/icons-material/Edit'
import { Button, Chip, Grid, MenuItem, Stack, TextField, Tooltip } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { render } from 'react-dom'
import { formatDate } from '@/utils/date'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { NextPage } from 'next'
import CustomDatePickerWithNoControll from '@/@core/components/CustomInputs/DatePicker'

enum OrderStatus {
  New = 1,
  WaitingVisitPayment = 2,
  Pending = 3,
  AssingedToProvider = 4,
  OnGoing = 5,
  InProcess = 6,
  WaitingTransactionPayment = 7,
  Completed = 8,

  Canceled = 20,
  Rejected = 30
}
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 },
];
const OrderOptionStatus = [
  {
    name: 'New',
    id: 1
  },
  {
    name: 'Waiting for Visit Payment',
    id: 2
  },
  {
    name: 'Pending',
    id: 3
  },
  {
    name: 'Assigned to Provider',
    id: 4
  },
  {
    name: 'On Going',
    id: 5
  },
  {
    name: 'In Process',
    id: 6
  },
  {
    name: 'Waiting for Transaction Payment',
    id: 7
  },
  {
    name: 'Completed',
    id: 8
  },
  {
    name: 'Canceled',
    id: 20
  },
  {
    name: 'Rejected',
    id: 30
  }
]
const getStatusLabel = (status: number): string => {
  switch (status) {
    case OrderStatus.New:
      return 'New'
    case OrderStatus.WaitingVisitPayment:
      return 'Waiting for Visit Payment'
    case OrderStatus.Pending:
      return 'Pending'
    case OrderStatus.AssingedToProvider:
      return 'Assigned to Provider'
    case OrderStatus.OnGoing:
      return 'On Going'
    case OrderStatus.WaitingTransactionPayment:
      return 'Waiting for Transaction Payment'
    case OrderStatus.InProcess:
      return 'In Process'
    case OrderStatus.Completed:
      return 'Completed'
    case OrderStatus.Canceled:
      return 'Canceled'
    case OrderStatus.Rejected:
      return 'Rejected'
    default:
      return 'Not Activated'
  }
}

const getStatusColor = (status: number): string => {
  switch (status) {
    case OrderStatus.New:
      return 'primary.main'
    case OrderStatus.WaitingVisitPayment:
    case OrderStatus.WaitingTransactionPayment:
      return 'warning.main'
    case OrderStatus.Pending:
      return 'info.main'
    case OrderStatus.AssingedToProvider:
      return 'success.main'
    case OrderStatus.OnGoing:
      return 'secondary.main'
    case OrderStatus.InProcess:
      return 'error.main'
    case OrderStatus.Completed:
      return 'success.dark'
    case OrderStatus.Canceled:
    case OrderStatus.Rejected:
      return 'error.dark'
    default:
      return 'defaultColor'
  }
}

const AssignmentsPage = ({id}:any) => {
  const { isAuthorizedTo } = useAuthorization()

  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      fromDate: null,
      toDate: null,
      paymentMethodId: null,
      companyId:id,
      status:[1,2,3,4,5,6,7,8,20,30] ,
    },
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.assignments.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.data.searchText) return
    setSearchCriteria(prev => ({
      ...prev,
      data: { ...prev.data, searchText: text },
      pageIndex: prev.pageIndex,
      pageSize: prev.pageSize
    }))
  }

  const handleUpdateAssignmentStatus = async (data: any, status: number) => {
    try {
      await fetcher.put(apiConfigs.routes.assignments.updateStatus(data.id), { status })
      mutate()
      toast.success('Assignment status updated successfully')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  const updateFilter = (field: string, value: string | number | number[] |null) => {
    if(field=="paymentMethodId" && value==''){
      setSearchCriteria((prev) => ({
        ...prev,
        data: { ...prev.data, paymentMethodId: null },
      }));
      return;
    
    
    
    }
    if (
      field === 'status' &&
      Array.isArray(value) &&
      value[0] === 0
    ) {
      setSearchCriteria((prev) => ({
        ...prev,
        data: { ...prev.data, status:[1,2,3,4,5,6,7,8,20,30] },
      }));
      return;
    }

    
    setSearchCriteria((prev) => ({
      ...prev,
      data: { ...prev.data, [field]: value },
    }));
  };

  useEffect(() => {
    mutate();
  }, [searchCriteria]);
  const columns = [
    { field: 'id', headerName: 'ID', flex: 1 },
    // {
    //   field: 'CustomerName',
    //   headerName: 'CUSTOMER NAME',
    //   flex: 1,
    //   renderCell: (params: any) => {
      
    //     return`${params.row?.customer.firstName} ${params.row?.customer.lastName}`
    //   }
    // },
    {
      field: 'customer',
      headerName: 'CUSTOMER PHONE',
      flex: 1,
      renderCell: (params: any) => `${params.value.phoneExt} ${params.value.phone}`
    },
    { field: 'service', headerName: 'SERVICE', flex: 1, renderCell: (params: any) => params.value.name },
    { field: 'createDate', headerName: 'CREATE DATE', flex: 1, renderCell: (params: any) => formatDate(params.value) },
    {
      field: 'status',
      headerName: 'STATUS',
      flex: 1,
      renderCell: (params: any) => (
        <Chip
          label={getStatusLabel(params.value)}
          variant='outlined'
          sx={{ borderColor: getStatusColor(params.value), color: getStatusColor(params.value) }}
        />
      )
    },
    {
      field: 'actions',
      headerName: 'ACTIONS',
      flex: 1,
      renderCell: (params: any) => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}

          {/* )} */}
          <Link href={`/assignments/${params.row?.id}/show`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon color='info' className='cursor-pointer' />
            </Tooltip>
          </Link>
          {/* <Link href={`/assignments/${params.row?.id}`}>
            <Tooltip title='Edit'>
              <EditIcon className='cursor-pointer' color='warning' />
            </Tooltip>
          </Link> */}
        </Stack>
      )
    }
  ]

  const handleExport = async () => {
    try {
      const csvResponse = await fetch(apiConfigs.routes.assignments.export, {
        method: 'POST',
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ searchText: searchCriteria.data.searchText })
      })
      const blob = await csvResponse.blob()

      const url = window.URL.createObjectURL(blob) // Create a temporary URL for download
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'assignments.csv') // Set the download filename
      document.body.appendChild(link)
      link.click() // Simulate a click to trigger download
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      toast.error('Error exporting data')
    }
  }

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title='Assignments'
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
            <Link href='/assignments/create'>
              <Button variant='contained' color='primary' size='small'>
                Create Assignment
              </Button>
            </Link>
            {/* )} */}
          </>
        }
        mainContent={
          <>
             <Grid container spacing={2} alignItems="center">
              <Grid item xs={3}>
                <CustomDatePickerWithNoControll
                  label="Period Time From"
                  onChange={(date: string | null) => updateFilter('fromDate', date)}
                />
              </Grid>
              <Grid item xs={3}>
                <CustomDatePickerWithNoControll
                  label="Period Time To"
                  onChange={(date: string | null) => updateFilter('toDate', date)}
                  minDate={searchCriteria.data.fromDate ? searchCriteria.data.fromDate : undefined}
                />
              </Grid>
              <Grid item xs={3}>
                <TextField
                  select
                  fullWidth
                  label="Order Status"
                  value={searchCriteria.data.status}
                  onChange={(e) => updateFilter('status', [Number(e.target.value)])}
                >
                  <MenuItem value=''>All</MenuItem>
                  {OrderOptionStatus.map((status) => (
                    <MenuItem key={status.id} value={status.id}>
                      {status.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={3}>
                <TextField
                  select
                  fullWidth
                  label="Payment Type"
                  value={searchCriteria.data.paymentMethodId}
                  onChange={(e) => updateFilter('paymentMethodId', e.target.value)}
                >
             <MenuItem value="">All</MenuItem>
                  {PaymentTypes.map((type) => (
                    <MenuItem key={type.id} value={type.id}>
                      {type.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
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
          </>
       
        }
      />
    </Grid>
  )
}

export default AssignmentsPage
