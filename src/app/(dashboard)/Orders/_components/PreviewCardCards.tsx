// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'

import TableCell from '@mui/material/TableCell'
import { styled } from '@mui/material/styles'

// ** Configs
import { formatDate, formatDateTime } from '@/utils/date'
import { Chip, CircularProgress, TextField, Tooltip } from '@mui/material'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import Link from 'next/link'
import { useFormContext } from 'react-hook-form'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { useEffect } from 'react'
import CustomDatePicker from '@/@core/components/CustomInputs/CustomDatePicker'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import { apiConfigs } from '@/configs/apiConfigs'
import { fetcher } from '@/@core/utils/clientHelpers'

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
const CustomDivider = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      width: '100%',
      my: 2 // Add vertical spacing (optional)
    }}
  >
    <Box
      sx={{
        width: '50%', // Half the width of the parent
        height: '1px', // Thickness of the divider
        backgroundColor: '#e7e3fc1f' // Default MUI divider color
      }}
    />
  </Box>
)
const MUITableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: 0,
  paddingLeft: '0 !important',
  paddingRight: '0 !important',
  paddingTop: `${theme.spacing(1)} !important`,
  paddingBottom: `${theme.spacing(1)} !important`
}))

const PreviewCardCards = ({ data, isLoading }: any) => {
  const { id: orderId } = useParams()
  const { control, reset } = useFormContext()

  const { data: response } = useSWR(apiConfigs.routes.assignments.providers(orderId as string), fetcher.get)

  useEffect(() => {
    if (data)
      reset({
        visitDate: data?.visitDate,
        visitTime: data?.visitTime,
        provider: response?.data?.find((item: any) => item.id == data.providerId)
      })
  }, [data, reset, response])

  if (isLoading) return <CircularProgress />

  return (
    <Card>
      <CardContent>
        <Grid container>
          <Grid item sm={6} xs={6}>
            <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
              Assignment Details : #{data?.id}
            </Typography>
          </Grid>
          <Grid item sm={12} xs={12}>
            <Box>
              <Table sx={{}}>
                <TableBody>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Date:{' '}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {formatDateTime(data?.createDate)}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>

                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Status:{' '}
                        <Chip
                          label={getStatusLabel(data?.status)}
                          variant='outlined'
                          size='small'
                          sx={{ borderColor: getStatusColor(data?.status), color: getStatusColor(data?.status) }}
                        />
                      </Typography>
                    </MUITableCell>
                  </TableRow>

                  {data?.serviceIssue && (
                    <TableRow>
                      <MUITableCell>
                        <Typography color='primary' variant='body2'>
                          Issue:{' '}
                          <Typography component={'span'} color='white' variant='subtitle2'>
                            {data?.serviceIssue}
                          </Typography>
                        </Typography>
                      </MUITableCell>
                    </TableRow>
                  )}
                  {data?.couponCode && data?.couponCode != '' && data?.coupon?.couponType!=1 ? (
                    <>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Total Before Discount:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              <del>{data?.totalAmount} KWD</del>
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Total After Discount:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.netTotalAmount} KWD
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                    </>
                  ) : (
                    <TableRow>
                      <MUITableCell>
                        <Typography color='primary' variant='body2'>
                          Total :{' '}
                          <Typography component={'span'} color='white' variant='subtitle2'>
                            {data?.netTotalAmount} KWD
                          </Typography>
                        </Typography>
                      </MUITableCell>
                    </TableRow>
                  )}

                  {data?.couponCode && data?.couponCode != ''&& data?.coupon?.couponType!=1  && (
                    <>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Coupon Code:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.couponCode}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Discount :{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.discountValue} {`${data?.discountType == 1 ? '%' : 'KWD'} `}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                    </>
                  )}

                  {data?.status == 8 && data?.orderTransactions[1] && (
                    <>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Payment Method:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.orderTransactions[1]?.paymentMethod?.nameEn} KWD
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Track Id :{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.orderTransactions[1].paymentReferenceNumber}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                    </>
                  )}
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Notes:{' '}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {data?.notes}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Grid>
        </Grid>
      </CardContent>

      <Divider />
      <CardContent>
        <Grid container>
          <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
            <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
              Visit Details :
            </Typography>
          </Grid>

          <Grid item sm={12} xs={12}>
            <Box>
              <Table sx={{}}>
                <TableBody>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Payment:{' '}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {data?.orderTransactions?.[0]?.paymentMethod?.nameEn}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  {data?.coupon?.couponType == 1 && (
                    <>

                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Coupon Code:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.couponCode}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Visit Fees Before Discount:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                           <del>   {`${data?.visitFees} KWD`}</del>
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                    </>
                  )}

                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Visit Fees :{' '}
                        <Typography component={'span'} color='white' variant='subtitle2'>
                          {`${data?.netVisitFees} KWD`}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  {/* <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Discount :{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.discountValue} {`${data?.discountType == 1 ? '%' : 'KWD'} `}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow> */}
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Track ID:{' '}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {data?.orderTransactions?.[0]?.paymentReferenceNumber}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        {/* Visit Date:{' '} */}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {/* {formatDate(data?.visitDate)} */}
                          {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              {...register('visitDate')}
                              label='Visit Date'
                              defaultValue={dayjs(data?.visitDate)}

                            />
                          </LocalizationProvider> */}
                          <CustomDatePicker control={control} name='visitDate' label='Visit Date' fullWidth={false} />
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        {/* Visit Time:{' '} */}
                        <Typography component='span' color='white' variant='subtitle2'>
                          {/* {data?.visitTime} */}
                          <CustomTextField
                            control={control}
                            name='visitTime'
                            label='Visit Time'
                            size='small'
                            fullWidth={false}
                          />
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Grid>
        </Grid>
      </CardContent>

      <Divider />
      <CardContent>
        <Grid container>
          <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
            <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
              Customer Details :
              <Tooltip title='Customer Details'>
                <Link className='underline' href={`/customers/${data?.customer?.id}`}>
                  #{data?.customer?.id}
                </Link>
              </Tooltip>
            </Typography>
          </Grid>

          <Grid item sm={12} xs={12}>
            <Box>
              <Table sx={{}}>
                <TableBody>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Name:{' '}
                        <Typography component={'span'} color='white' variant='subtitle2'>
                          {`${data?.customer?.firstName} ${data?.customer?.lastName}`}
                        </Typography>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  <TableRow>
                    <MUITableCell>
                      <Typography style={{ color: 'yellow' }} variant='body2'>
                        <a
                          target='_self'
                          href={`tel:${data?.customer?.phoneExt}${data?.customer?.phone}`}
                          style={{ color: 'yellow' }}
                        >
                          Phone: {`${data?.customer?.phoneExt} ${data?.customer?.phone}`}
                        </a>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  <TableRow>
                    <MUITableCell>
                      <Typography variant='body2'>
                        <a target='_self' href={`mailto:${data?.customer?.email}`} style={{ color: 'yellow' }}>
                          Email: {data?.customer?.email}
                        </a>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                  <TableRow>
                    <MUITableCell>
                      <Typography color='primary' variant='body2'>
                        Address:{' '}
                        <Link href={`/addresses/${data?.cutomerAddressId}`}>
                          <Typography component={'span'} color='white' variant='subtitle2'>
                            {`${data?.customerAddress?.apartmentNumber}, ${data?.customerAddress?.floor}, ${data?.customerAddress?.buildingNumber}, ${data?.customerAddress?.street}, ${data?.customerAddress?.address}`}
                          </Typography>
                        </Link>
                      </Typography>
                    </MUITableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
      <Divider />
      <Typography color='primary' variant='h5' sx={{ fontWeight: 600, padding: '1.25rem' }}>
        Service Details
        {/* <Tooltip title='Customer Details'>
                <Link className='underline' href={`/customers/${data?.customer?.id}`}>#{data?.customer?.id}</Link>
              </Tooltip>  */}
      </Typography>

      <Box sx={{ marginInlineStart: '1.25rem' }}>
        <Table sx={{}}>
          <TableBody>
            <TableRow>
              <MUITableCell>
                <Typography color='primary' variant='body2'>
                  Service Name:{' '}
                  <Typography component={'span'} color='white' variant='subtitle2'>
                    {`${data?.service.name} `}
                  </Typography>
                </Typography>
              </MUITableCell>
            </TableRow>

            {data?.service?.description != '' && data?.service?.description && (
              <TableRow>
                <MUITableCell>
                  <Typography color='primary' variant='body2'>
                    Description:{' '}
                    <Typography component={'span'} color='white' variant='subtitle2'>
                      {`${data?.service.description} `}
                    </Typography>
                  </Typography>
                </MUITableCell>
              </TableRow>
            )}
            <TableRow>
              <MUITableCell>
                <Typography color='primary' variant='body2'>
                  Service Fee:{' '}
                  <Typography component={'span'} color='white' variant='subtitle2'>
                    {`${data?.service.fee} KWD `}
                  </Typography>
                </Typography>
              </MUITableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Box>
      {data?.procedures.length > 0 && (
        <CardContent sx={{ marginInlineStart: '10px' }}>
          <Grid container>
            <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
              <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
                Procedures Details
                {/* <Tooltip title='Customer Details'>
                <Link className='underline' href={`/customers/${data?.customer?.id}`}>#{data?.customer?.id}</Link>
              </Tooltip>  */}
              </Typography>
            </Grid>
            {data?.procedures.map((item: any) => (
              <>
                <CustomDivider />
                <Grid item sm={12} xs={12}>
                  <Box sx={{ marginInlineStart: '10px' }}>
                    <Table sx={{}}>
                      <TableBody>
                        <TableRow>
                          <MUITableCell>
                            <Typography color='primary' variant='body2'>
                              Name:{' '}
                              <Typography component={'span'} color='white' variant='subtitle2'>
                                {`${item.name} `}
                              </Typography>
                            </Typography>
                          </MUITableCell>
                        </TableRow>

                        <TableRow>
                          <MUITableCell>
                            <Typography color='primary' variant='body2'>
                              description:{' '}
                              <Typography component={'span'} color='white' variant='subtitle2'>
                                {`${item.description} `}
                              </Typography>
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography color='primary' variant='body2'>
                              price:{' '}
                              <Typography component={'span'} color='white' variant='subtitle2'>
                                {`${item.price} KWD `}
                              </Typography>
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Box>
                </Grid>
              </>
            ))}
          </Grid>
        </CardContent>
      )}
      <CustomDivider />
      {data?.serviceIssuesList.length > 0 && (
        <CardContent sx={{ marginInlineStart: '10px' }}>
          <Grid container>
            <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
              <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
                Service Issues Details
                {/* <Tooltip title='Customer Details'>
                <Link className='underline' href={`/customers/${data?.customer?.id}`}>#{data?.customer?.id}</Link>
              </Tooltip>  */}
              </Typography>
            </Grid>
            {data?.serviceIssuesList.map((item: any) => (
              <>
                <CustomDivider />
                <Grid item sm={12} xs={12}>
                  <Box sx={{ marginInlineStart: '10px' }}>
                    <Table sx={{}}>
                      <TableBody>
                        <TableRow>
                          <MUITableCell>
                            <Typography color='primary' variant='body2'>
                              Name:{' '}
                              <Typography component={'span'} color='white' variant='subtitle2'>
                                {`${item.name} `}
                              </Typography>
                            </Typography>
                          </MUITableCell>
                        </TableRow>

                        <TableRow>
                          <MUITableCell>
                            <Typography color='primary' variant='body2'>
                              description:{' '}
                              <Typography component={'span'} color='white' variant='subtitle2'>
                                {`${item.description} `}
                              </Typography>
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Box>
                </Grid>
                <Divider />
              </>
            ))}
          </Grid>
        </CardContent>
      )}
      {data?.status == 7 && data?.orderTransactions?.filter((item: any) => item.type == 2)?.length > 0 && (
        <>
          <Divider />
          <CardContent>
            <Grid container>
              <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
                <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
                  Service Payment Details :
                </Typography>
              </Grid>

              <Grid item sm={12} xs={12}>
                <Box>
                  <Table sx={{}}>
                    <TableBody>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Payment:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {data?.orderTransactions?.filter((item: any) => item.type == 2)[0]?.paymentMethod?.nameEn}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Track ID:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {
                                data?.orderTransactions?.filter((item: any) => item.type == 2)[0]
                                  ?.paymentReferenceNumber
                              }
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Service Fees:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {`${data?.serviceFees} KWD`}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Visit Fees:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {`${data?.visitFees} KWD`}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Net Total:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {`${data?.totalAmount} KWD`}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </>
      )}

      {data?.provider && (
        <>
          <Divider />
          <CardContent>
            <Grid container>
              <Grid item sm={6} xs={6} sx={{ mb: 2 }}>
                <Typography color='primary' variant='h6' sx={{ fontWeight: 600 }}>
                  Provider Details : <Link href={`/providers/${data?.provider?.id}`}>#{data?.provider?.id}</Link>
                </Typography>
              </Grid>

              <Grid item sm={12} xs={12}>
                <Box>
                  <Table sx={{}}>
                    <TableBody>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            Name:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                              {`${data?.provider?.firstName} ${data?.provider?.lastName}`}
                            </Typography>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            <a
                              target='_self'
                              href={`tel:${data?.provider?.phoneExt}${data?.provider?.phone}`}
                              style={{ color: 'yellow' }}
                            >
                              Phone: {`${data?.provider?.phoneExt} ${data?.provider?.phone}`}
                            </a>
                          </Typography>
                        </MUITableCell>
                      </TableRow>
                      {/* <TableRow>
                        <MUITableCell>
                          <Typography color='primary' variant='body2'>
                            {/* ID:{' '}
                            <Typography component={'span'} color='white' variant='subtitle2'>
                            {`${data?.provider?.firstName} ${data?.provider?.lastName}`}
                            </Typography>
                            <CustomAutocomplete
                              control={control}
                              label='Provider'
                              name='provider'
                              options={response?.data || []}
                              loading={isLoading}
                              getOptionLabel={(option: any) => option.name}
                              fullWidth={false}
                              defaultValue={{ id: 0, name: '' }}
                            />
                          </Typography>
                        </MUITableCell>
                      </TableRow> */}
                    </TableBody>
                  </Table>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </>
      )}

      {data?.attachmentsUrls?.length > 0 && (
        <Grid item sm={12} xs={12} sx={{ marginInlineStart: '10px' }}>
          <Typography color='primary' variant='body2'>
            User's Attachments
            <div className='grid grid-cols-4 gap-2'>
              {data?.attachmentsUrls?.map((item: any) => (
                <div className='col-span-1 rounded'>
                  <a href={item} target='_blank'>
                    <img src={item} alt={item} className='w-full h-36 rounded' />
                  </a>
                </div>
              ))}
              <div className='col-span-1'></div>
            </div>
          </Typography>
        </Grid>
      )}

      {data?.providerAttachmentsUrls?.length > 0 && (
        <Grid item sm={12} xs={12} sx={{ marginInlineStart: '10px' }}>
          <Typography color='primary' variant='body2'>
            Provider Attachments
            <div className='grid grid-cols-4 gap-2'>
              {data?.providerAttachmentsUrls?.map((item: any) => (
                <div className='col-span-1 rounded'>
                  <a href={item} target='_blank'>
                    <img src={item} alt={item} className='w-full h-36 rounded' />
                  </a>
                </div>
              ))}
              <div className='col-span-1'></div>
            </div>
          </Typography>
        </Grid>
      )}
    </Card>
  )
}

export default PreviewCardCards
