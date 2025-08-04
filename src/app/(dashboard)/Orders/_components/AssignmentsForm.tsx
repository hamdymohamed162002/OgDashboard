'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomDatePicker from '@/@core/components/CustomInputs/CustomDatePicker'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import dayjs from 'dayjs'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FieldValues, useForm, useWatch } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import { AddressFormDialog } from './AddressFormDialoge'
import { CustomerFormDialog } from './CustomerFormDialoge'

const formSchema = z.object({
  category: z.object({ id: z.number(), name: z.string().min(1, 'Field is required') }),
  service: z.object({ id: z.number(), name: z.string().min(1, 'Field is required') }),
  serviceIssues: z.object({ id: z.number(), name: z.string().min(1, 'Field is required') }),
  customer: z.object({ id: z.number(), name: z.string().min(1, 'Field is required') }),
  customerAddress: z.object({ id: z.number(), address: z.string() }).optional(),
  serviceIssue: z.string().optional().nullable(),
  visitdate: z.any(),
  visitTime: z.object({ slotEnd: z.string(), slotStart: z.string() }),
  imageBase64: z.string().optional().nullable()
})

type formType = z.infer<typeof formSchema>

const AssignmentsForm = ({
  initialData,
  onSubmit,loading
}: {
  initialData?: formType & { attachments: string[]; serviceId: number; categoryId: number; createDate: string }
  onSubmit: (data: FieldValues) => void,
  loading:boolean
}) => {
  const { id } = useParams()

  const [isAddressFormOpen, setIsAddressFormOpen] = useState(false)
  const [isCustomerFormOpen, setIsCustomerFormOpen] = useState(false)

  const {
    reset,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: { id: 0, name: '' },
      service: { id: 0, name: '' },
      visitdate: new Date(),
      serviceIssues: { id: 0, name: '' },
      customer: { name: '', id: 0 },
      customerAddress: { id: 0, address: '' },
      visitTime: { slotStart: '', slotEnd: '' }
    }
  })

  const categoryId = watch('category')?.id
  const serviceId = watch('service')?.id
  const customerId = watch('customer')?.id
  const visitDate = watch('visitdate')
const watcha=useWatch({control})
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.Subcategories.list, fetcher.get)
  const { data: customersResponse } = useSWR(apiConfigs.routes.customers.list, fetcher.get)
  const { data: servicesResponse } = useSWR(
    categoryId ? apiConfigs.routes.categories.get(categoryId.toString()) : null,
    fetcher.get
  )
  const { data: serviceIssuesResponse } = useSWR(
    serviceId ? apiConfigs.routes.serviceIssues.all(serviceId.toString()) : null,
    fetcher.get
  )
  const { data: customerAddressesResponse,mutate:ReftchAdrees } = useSWR(
    customerId ? apiConfigs.routes.addresses.customer(customerId.toString()) : null,
    fetcher.get
  )

  const servicesData = servicesResponse ? (servicesResponse.data ? servicesResponse.data.service : []) : []

  const serviceIssuesData = serviceIssuesResponse
    ? [...serviceIssuesResponse?.data, { id: 0, name: 'Other' }]
    : [{ id: 0, name: 'Other' }]

  const { data: timeSlotsResponse } = useSWR(
    serviceId && visitDate ? apiConfigs.routes.services.timeSlots(serviceId.toString()) : null,
    url => fetcher.post(url, { visitDate })
  )
  useEffect(() => {
    console.log(customerAddressesResponse?.data,'aloo')
  }, [customerAddressesResponse])

  const submit = (data: any) => {
    onSubmit({
      ...data,
      serviceIssueId: data.serviceIssues.id == 0 ? data.problem : data.serviceIssues.id,
      customerId: data.customer.id,
      customerAddressId: data.customerAddress.id,
      serviceId: data.service.id,
      visitTime: `${data.visitTime.slotStart.slice(0, -3)} - ${data.visitTime.slotEnd.slice(0, -3)}`
    })
  }

  useEffect(() => {
    setValue('customerAddress', { id: 0, address: '' })
  }, [watch('customer')?.id])


  useEffect(() => {
console.log(watcha)
  }, [watcha])


  const onError = (errors: any) => {
    console.error("Validation errors:", errors);
  };


  useEffect(() => {
    if (initialData)
      reset({
        ...initialData,
        category: categoriesResponse?.data?.find((item: any) => item.id == initialData.categoryId),
        service: servicesResponse?.data?.find((item: any) => item.id == initialData.serviceId),
        customer: customersResponse?.data?.find((item: any) => item.id == initialData.customer.id),
        visitTime: {
          //@ts-ignore
          slotStart: initialData?.visitTime?.split('-')[0].concat(':00'),
          //@ts-ignore
          slotEnd: initialData?.visitTime?.split('-')[1].concat(':00')
        }
      })
  }, [initialData, servicesResponse, categoriesResponse, reset])

  return (
    <>
      <form onSubmit={handleSubmit(submit,onError)} className='mb-2 space-y-2' autoComplete='off'>
        <Grid container className='flex justify-between pb-2'>
          <h3 className='text-2xl font-semibold'>{id ? 'Assignment Information' : 'Add Assignment'}</h3>
          <Button disabled={loading} variant='contained' type='submit'>
            {id ? 'Save Changes' : 'Add Assignment'}
          </Button>
        </Grid>
        <CardContentContainer
          title='Assignment Details'
          mainContent={
            <Grid container item xs={12} spacing={3}>
              <Grid item xs={12}>
                <CustomAutocomplete
                  options={categoriesResponse?.data || []}
                  getOptionLabel={(option: any) => option.name}
                  control={control}
                  label='Category'
                  name='category'
                />
              </Grid>
              <Grid item xs={6}>
                <CustomAutocomplete
                  options={servicesResponse?.data.services || []}
                  getOptionLabel={(option: any) => option.name}
                  control={control}
                  label='Service'
                  notUniqe
                  name='service'
                  disabled={!categoryId}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomAutocomplete
                  options={serviceIssuesData || []}
                  getOptionLabel={(option: any) => option.name}
                  control={control}
                  label='Service Issue'
                  name='serviceIssues'
                  notUniqe
                  disabled={!serviceId}
                />
              </Grid>
              {watch('serviceIssues')?.name === 'Other' && (
                <Grid item xs={12}>
                  <CustomTextField control={control} label='Problem' name='serviceIssue' multiline rows={3} />
                </Grid>
              )}
              <Grid item xs={6}>
                <CustomDatePicker
                  control={control}
                  label='Date'
                  name='visitdate'
                  minDate={dayjs()}
                  maxDate={dayjs().add(10, 'day')}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomAutocomplete
                  options={timeSlotsResponse?.data || []}
                  control={control}
                  label='Time slots'
                  name='visitTime'
                  disabled={!watch('visitdate') || !serviceId}
                  notUniqe
                  getOptionLabel={(option: any) => `${option.slotStart.slice(0, -3)} - ${option.slotEnd.slice(0, -3)}`}
                />
              </Grid>
              <Grid item xs={6}>
                <CustomAutocomplete
                  options={customersResponse?.data || []}
                  getOptionLabel={(option: any) => option.name}
                  control={control}
                  label='Customer'
                  name='customer'
                  // onChange={(event, newValue) => {
                  //   setValue('customer', newValue)
                  //   setValue('customerAddress', { id: 0, address: '' })
                  // }}
                />
              </Grid>
              <Grid item xs={6} container alignItems='center'>
                <Button variant='contained' type='button' onClick={() => setIsCustomerFormOpen(true)}>
                  Add Customer
                </Button>
              </Grid>
              <Grid item xs={6}>
                <CustomAutocomplete
                  options={customerAddressesResponse?.data || []}
                  getOptionLabel={(option: any) => option.address}
                  control={control}
                  label='Address'
                  name='customerAddress'
                  disabled={!customerId}
                  notUniqe
                />
              </Grid>
              <Grid item xs={6} container alignItems='center'>
                <Button variant='contained' type='button' onClick={() => setIsAddressFormOpen(true)}>
                  Add Address
                </Button>
              </Grid>
            </Grid>
          }
        />
        <CardContentContainer
          title='Assignment Image'
          mainContent={<CustomFileInput control={control} name='imageBase64' initialValue={''} />}
        />
      </form>

      <AddressFormDialog ReftchAdrees={ReftchAdrees} open={isAddressFormOpen} onClose={() => setIsAddressFormOpen(false)} userId={customerId} />
      <CustomerFormDialog open={isCustomerFormOpen} onClose={() => setIsCustomerFormOpen(false)} />
    </>
  )
}

export default AssignmentsForm
