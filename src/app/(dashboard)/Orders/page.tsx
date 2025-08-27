'use client'
import DeleteConfirmDialog from '@/@core/components/DeleteConfirmDialog'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import useAuthorization, { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import EditIcon from '@mui/icons-material/Edit'
import { Accordion, AccordionDetails, AccordionSummary, Button, Chip, Divider, Grid, InputAdornment, MenuItem, Stack, TextField, Tooltip, Typography } from '@mui/material'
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
import { useSession } from 'next-auth/react'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import GovernoratesMultiSelect from '@/@core/components/CustomInputs/GovernorateAutoComplete'
import AreasAutoComplete from '@/@core/components/CustomInputs/AreasAutoComplete'
import BlockAutoComplete from '@/@core/components/CustomInputs/BlockAutoComplete'
enum OrderStatus {
  New = 1,
  UnderProcessing = 2,
  OutForDelevry = 3,
  Completed = 4,
  OnGoing = 5,
  InProcess = 6,
  PaymentFaild = 7,
  Canceled = 8,


  Refunded = 9,

}
const StatsCard = ({ title, amount, icon } :any) => {
  return (
    <div className="flex  items-center justify-between bg-white  rounded-xl p-4 ">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-2xl font-semibold">
          {amount}
        </h2>
      </div>

        <img src={icon} alt="icon" className="w-11 h-11" />

    </div>
  );
};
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
    name: 'Under Processing',
    id: 2
  },
  {
    name: 'Out For Delivery',
    id: 3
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
    name: 'Payment Failed',
    id: 7
  },
  {
    name: 'Completed',
    id: 4
  },
  {
    name: 'Canceled',
    id: 8
  },
  {
    name: 'Refunded',
    id: 9
  }
]
const getStatusLabel = (status: number): string => {
  switch (status) {
    case OrderStatus.New:
      return 'New'
    case OrderStatus.UnderProcessing:
      return 'Under Processing'
    case OrderStatus.OutForDelevry:
      return 'Out For Delivery'
    case OrderStatus.Completed:
      return 'Completed'
    case OrderStatus.OnGoing:
      return 'On Going'

    case OrderStatus.InProcess:
      return 'In Process'
    case OrderStatus.Completed:
      return 'Completed'
    case OrderStatus.Canceled:
      return 'Canceled'
    case OrderStatus.Refunded:
      return 'Refunded'
    default:
      return 'Not Activated'
  }
}

const getStatusColor = (status: number): string => {
  switch (status) {
    case OrderStatus.New:
      return '#1976d2' // primary.main
    case OrderStatus.UnderProcessing:
    case OrderStatus.PaymentFaild:
      return '#ed6c02' // warning.main
    case OrderStatus.OutForDelevry:
      return '#0288d1' // info.main
    case OrderStatus.Completed:
      return '#2e7d32' // success.main
    case OrderStatus.OnGoing:
      return '#9c27b0' // secondary.main
    case OrderStatus.InProcess:
      return '#d32f2f' // error.main
    case OrderStatus.Completed:
      return '#1b5e20' // success.dark
    case OrderStatus.Canceled:
    case OrderStatus.Refunded:
      return '#b71c1c' // error.dark
    default:
      return '#bdbdbd' // fallback/defaultColor (e.g., grey)
  }
}

const OrdersPage = () => {
  const { isAuthorizedTo } = useAuthorization()
  const { data: session } = useSession()
    let IsNotAdmin = session?.user?.StoreId as any
  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
      searchText: '',
      fromDate: null,
      toDate: null,
      paymentMethodId: null,
      AmountFrom: null,
      AmountTo: null,
      GovernorateId: null,
      AreaId: null,
      BlockId: null,
     Status:[1,2,3,4,5,6,7,8,20,30] ,
    },
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.assignments.filter, url => fetcher.post(url, searchCriteria))
  const {
    data: responsee,
    // isLoading,
    // mutate
  } = useSWR(apiConfigs.routes.assignments.Summary, url => fetcher.get(url))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({
      ...prev,
      Data: { ...prev.Data, searchText: text },
      pageIndex: prev.pageIndex,
      pageSize: prev.pageSize
    }))
  }
  const updateSearchCriteria = (field: string, value: any) => {
    setSearchCriteria(prev => ({
      ...prev,
      Data: {
        ...prev.Data,
        [field]: value
      },
      pageIndex: 0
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
        Data: { ...prev.Data, paymentMethodId: null },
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
        Data: { ...prev.Data, status:[1,2,3,4,5,6,7,8,20,30] },
      }));
      return;
    }


    setSearchCriteria((prev) => ({
      ...prev,
      Data: { ...prev.Data, [field]: value },
    }));
  };

  useEffect(() => {
    mutate();
  }, [searchCriteria]);
  const columns = [
    { field: 'Id', headerName: 'ORDER ID', flex: 1 },
    // {
    //   field: 'CustomerName',
    //   headerName: 'CUSTOMER NAME',
    //   flex: 1,
    //   renderCell: (params: any) => {

    //     return`${params.row?.customer.firstName} ${params.row?.customer.lastName}`
    //   }
    // },
    {
      field: 'Customer',
      headerName: 'CUSTOMER PHONE',
      flex: 1,
      renderCell: (params: any) => `${params.value?.PhoneExt} ${params.value?.PhoneNumber}`
    },
    // { field: 'service', headerName: 'SERVICE', flex: 1, renderCell: (params: any) => params.value.name },
    { field: 'CreateDate', headerName: 'CREATE DATE', flex: 1, renderCell: (params: any) => formatDate(params.value) },
    {
      field: 'Status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params: any) => (
        <Chip
          label={getStatusLabel(params.value)}
          variant='outlined'
          sx={{borderColor:'transparent', color: getStatusColor(params.value), backgroundColor: `${getStatusColor(params.value)}33` }}
        />
      )
    },
     {
       field: 'actions',
       headerName: 'ACTION',
       flex: 1,
       renderCell: (params: any) => (
         <Stack direction={'row'} gap={2}>
           {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}

           {/* )} */}
           <Link href={`/Orders/${params.row?.Id}`}>
             <Tooltip title='Show'>
               <VisibilityOutlinedIcon color='info' className='cursor-pointer' />
             </Tooltip>
           </Link>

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
        body: JSON.stringify({ searchText: searchCriteria.Data.searchText })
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
<>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3  mb-7 ">
      <StatsCard
        title="Total Sales"
        amount={`KWD ${responsee?.Data?.TotalOrdersValue} `}
        percentage="3"
            icon="/images/main/Icon (1).png"
      />
      <StatsCard
        title="Total Sales This Month"
     amount={`KWD ${responsee?.Data?.TotalAmountCurrentMonth} `}
        percentage="3"
        icon="/images/main/Icon.png"
      />
      <StatsCard
        title="Total Sales Last Month"
          amount={`KWD ${responsee?.Data?.TotalAmountLastMonth} `}
        percentage="3"
        icon="/images/main/Icon.png"
      />
    </div>
    <Grid container spacing={2}>
      <CardContentContainer
        title='Assignments'
       headerContent={
          <div className=' w-full  '>
            <div>
              <Accordion sx={{ boxShadow: 'none !important', border: 'none', backgroundColor: 'transparent' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>Filter</Typography>
                </AccordionSummary>
                <AccordionDetails className='px-3' sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <Grid container spacing={2}>


                        <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label='Payment Method '
                      // value={searchCriteria.data.paymentMethodId}
                      onChange={e => {}}
                    >
                      <MenuItem value=''>All</MenuItem>
                      {PaymentTypes.map(type => (
                        <MenuItem key={type.id} value={type.id}>
                          {type.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                      <TextField
                        type='number'
                        label='Selling Price From'
                        fullWidth
                        value={searchCriteria.Data.AmountFrom ?? ''}
                        onChange={e => {
                          const from = Number(e.target.value)
                          const to = searchCriteria.Data.AmountTo ?? Infinity
                          if (from <= to) updateSearchCriteria('AmountFrom', from)
                          else toast.error('Selling Price From cannot exceed To')
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={3}>
                      <TextField
                        type='number'
                        label='Selling Price To'
                        fullWidth
                        value={searchCriteria.Data.AmountTo ?? ''}
                        onChange={e => {
                          const to = Number(e.target.value)
                          const from = searchCriteria.Data.AmountFrom ?? -Infinity
                          if (from <= to) updateSearchCriteria('AmountTo', to)
                          else toast.error('Selling Price To must be greater than From')
                        }}
                      />
                    </Grid>
                          {/* <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label='Date Range '
                      // value={searchCriteria.data.paymentMethodId}
                      onChange={e => {}}
                    >
                      <MenuItem value=''>All</MenuItem>
                      {PaymentTypes.map(type => (
                        <MenuItem key={type.id} value={type.id}>
                          {type.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid> */}
                     <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label='Status'
                      // value={searchCriteria.data.paymentMethodId}
                      onChange={e => {}}
                    >
                      <MenuItem value=''>All</MenuItem>
                      {OrderOptionStatus.map(type => (
                        <MenuItem key={type.id} value={type.id}>
                          {type.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                         <Grid item xs={4}>
                    <GovernoratesMultiSelect
                                         isMultiSelect={false}
                                         value={searchCriteria.Data.GovernorateId ? [searchCriteria.Data.GovernorateId] : []}
                                         onChange={ids => updateSearchCriteria('GovernorateId', ids[0] || null)}
                                       />
                  </Grid>
                    <Grid item xs={4}>
                  <AreasAutoComplete
                                        value={searchCriteria.Data.AreaId ? [searchCriteria.Data.AreaId] : []}
                                        onChange={ids => updateSearchCriteria('AreaId', ids[0] || null)}
                                        governorateId={searchCriteria.Data.GovernorateId}
                                        isMultiSelect={false}
                                        disabled={!searchCriteria.Data.GovernorateId}
                                      />
                  </Grid>
                      <Grid item xs={12}>
                      <BlockAutoComplete
                                         isMultiSelect={false}
                                         value={searchCriteria.Data.BlockId ? [searchCriteria.Data.BlockId] : []}
                                         onChange={ids => updateSearchCriteria('BlockId', ids[0] || null)}
                                         areaId={searchCriteria.Data.AreaId}
                                       />
                  </Grid>
            </Grid>
                </AccordionDetails>
              </Accordion>
            </div>
            <Divider sx={{ my: 2, background: '#0071BA14' }} />
            <div className='flex flex-col md:flex-row items-start md:items-center justify-between w-full px-3 mt-4 gap-3'>
              <Grid item xs={12} md={4} sx={{ width: '100%' }}>
                <CustomSearchBar
                  placeholder="Search"
                  value={searchCriteria.Data.searchText}
                  onChange={updateSearchText}
                  fullWidth
                  size="small"
                />
              </Grid>
              <div className='flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end'>
                <Button
                  variant='outlined'
                  color='warning'
                  size='small'
                  onClick={handleExport}
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    borderRadius: '6px',
                    padding: '4px 12px',
                    height: '32px',
                    minWidth: 'auto'
                  }}
                >
                  Export
                </Button>
              </div>
            </div>
          </div>
        }
        mainContent={
          <>

                         <CustomDataGrid
             className='border-transparent'
             rows={response?.Data || []}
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
             filterMode='client'
             rowCount={response?.fullCount}
             onCellClick={(param, event) => {
               event.stopPropagation()
               event.defaultMuiPrevented = true
               return
             }}
             autoHeight
             getRowId={(row) => row.Id}
           />
          </>

        }
      />
    </Grid></>
  )
}

export default OrdersPage
