'use client'
import React, { useEffect, useState } from 'react';
import { Grid, TextField, MenuItem, Chip, Divider, Button } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import useSWR from 'swr';
import CustomDatePickerWithNoControll from '@/@core/components/CustomInputs/DatePicker';
import CardContentContainer from '@/@core/components/mui/CardContentContainer';
import { fetcher } from '@/@core/utils/clientHelpers';
import { apiConfigs } from '@/configs/apiConfigs';
import Link from 'next/link';




enum PaymentStatus {
  Paid = 'Paid',
  Pending = 'Pending',
  Failed = 'Failed',
}
enum OrderStatus {

  WaitingForPayment = 1,
  Pending = 3,
  AssingedToProvider = 4,
  OnGoing = 5,
  InProcess = 6,
  WaitingTransactionPayment = 7,
  paid = 2,

  Canceled = 20,
  paymentfailed = 30
}
const OrderOptionStatus = [
  {
    name: 'Waiting for Payment',
    id: 1
  },
  {
    name: 'Paid',
    id: 2
  },
  {
    name: 'Payment Failed',
    id: 30
  }
]
const getStatusLabel = (status: number): string => {
  switch (status) {

    case OrderStatus.WaitingForPayment:
      return 'Waiting for Payment'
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
    case OrderStatus.paid:
      return 'Paid'
    case OrderStatus.Canceled:
      return 'Canceled'
    case OrderStatus.paymentfailed:
      return 'Payment Failed'
    default:
      return 'Not Activated'
  }
}

const getStatusColor = (status: number): string => {
  switch (status) {

    case OrderStatus.WaitingForPayment:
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
    case OrderStatus.paid:
      return 'success.dark'
    case OrderStatus.Canceled:
    case OrderStatus.paymentfailed:
      return 'error.dark'
    default:
      return 'defaultColor'
  }
}
const TransactionsPage = () => {
  const { data: response, isLoading, mutate } = useSWR(apiConfigs.routes.transactions.filter, (url) =>
    fetcher.post(url, searchCriteria)
  );

  const [searchCriteria, setSearchCriteria] = useState({
    data: {
      searchText: '',
      fromDate: null,
      toDate: null,
      paymentMethodId: null,
      status: [1,2,3],
    },
    pageIndex: 0,
    pageSize: 10,
  });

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
    { field: 'id', headerName: 'ID', flex: 1,maxWidth:50 },
    {
      field: 'paymentMethod',
      headerName: 'PAYMENT METHOD',
      flex: 1,
      valueGetter: (params: any) => params.row.paymentMethod?.nameEn,
    },
    { field: 'fee', headerName: 'FEE', flex: 1, renderCell: (params: any) => `${params.value} KWD` },
    { field: 'paymentUrl', headerName: 'Payment Url', flex: 1, renderCell: (params: any) =><a href={params.value} >{params.value}</a> },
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
    { field: 'paymentReferenceNumber', headerName: 'TRACK ID', flex: 1,minWidth:300 },
  ];

  return (
    <Grid container spacing={2}>
      <CardContentContainer
        title="Transactions"
    headerContent={
      <Link href='https://billing.ottu.com/clientarea.php'>
              <Button variant='contained' color='primary' size='small'>
               Utto Login
              </Button>
            </Link>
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
              label="Payment Status"
              value={searchCriteria.data.status}
              onChange={(e) => updateFilter('status', [Number(e.target.value)])}
            >
              <MenuItem value="">All</MenuItem>
              {OrderOptionStatus.map((status) => (
                <MenuItem key={status?.id} value={status?.id}>
                  {status?.name}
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
              {[
                {
                  name:'Visa / master',
                  id:46
                },
                {
                  name:'Kent',
                  id:55
                }
              ].map((type) => (
                <MenuItem key={type?.id} value={type?.id}>
                  {type?.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Grid className='justify-end' item xs={4}>
          <TextField
            size="small"
            fullWidth
            label="Search"
            onChange={(e) => updateFilter('searchText', e.target.value)}
          />
        </Grid>
          <DataGrid
            className="border-transparent"
            rows={response?.data || []}
            columns={columns}
            checkboxSelection={false}
            pagination={true}
            onPaginationModelChange={(pagination) =>
              setSearchCriteria((prev) => ({ ...prev, pageIndex: pagination.page, pageSize: pagination.pageSize }))
            }
            pageSizeOptions={[10, 20, 50]}
            paginationModel={{
              page: searchCriteria.pageIndex,
              pageSize: searchCriteria.pageSize,
            }}
            loading={isLoading}
            disableRowSelectionOnClick
            paginationMode="server"
            filterMode="server"
            disableColumnFilter
            disableColumnSelector
            rowCount={response?.fullCount}
            autoHeight
          /></>
        }
      />
    </Grid>
  );
};

export default TransactionsPage;
