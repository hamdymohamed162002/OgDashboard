'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomAutocompleteMulti from '@/@core/components/CustomInputs/CustomAutoCompleteMulti'
import CustomCheckboxField from '@/@core/components/CustomInputs/CustomCheckbox'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomTimePicker from '@/@core/components/CustomInputs/CustomTimePicker'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { Address } from '@/components/Addresses'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Grid } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FieldValues, set, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import moment from 'moment'
import { countries } from '@core/components/CustomInputs/jsonData'
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'
import axiosInstance from '@/@core/utils/axiosInstance'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import CustomDatePicker from '@/@core/components/CustomInputs/CustomDatePicker'
import GoogleMapPicker from './GoogleMapPicker'
const formSchema = z.object({
  name: z.string().min(3, 'Field is required').max(50),
  nameForeign: z.string().min(3, 'Field is required').max(50),
  email: z.string().optional(),
  mobile: z.string().min(8, 'Phone must contain at least 8 character(s)'),
  status: z.boolean().default(false),
  isSubscriped: z.boolean().default(false),
  address: z.string().min(3, 'Field is required'),
  imageBase64: z.string().min(3, 'Field is required'),
  category: z.array(z.record(z.any())),
  country: z.record(z.any()),
  city: z.record(z.any()),
aboutUs: z.string().optional(),
  aboutUsForeign: z.string().optional(),
  phoneExt: z.record(z.any()),
  phone: z.string().min(3, 'Field is required').max(50),
  firstName: z.string().min(3, 'Field is required').max(50),
  lastName: z.string().min(3, 'Field is required').max(50)
})

type formType = z.infer<typeof formSchema>

const ProvidersForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()
  const { data: servicesResponse } = useSWR(apiConfigs.routes.services.list, fetcher.get)
  const [countryId, setCountryId] = useState<number | null>(null)
  const [cityId, setCityId] = useState<number | null>(null)
  const [citiesResponse, setcitiesResponse] = useState<any>(null)
  const [areasResponse, setareasResponse] = useState<any>(null)
  const [locations, setLocations] = useState<any>(null)
  const [locationError, setLocationError] = useState<any>(null)
  useEffect(() => {
    if (initialData) {
      setCountryId(initialData.countryId || null)
      setCityId(initialData.cityId || null)
      if (initialData.countryId) {
        refetchCities(initialData.countryId)
      }
    }
  }, [initialData])

  const { data: countriesResponse } = useSWR(apiConfigs.routes.countries.all, fetcher.get)

  const refetchCities = async (countryId: any) => {
    axiosInstance
      .get(apiConfigs.routes.cities.all(countryId))
      .then(response => {
        setcitiesResponse(response.data)
      })
      .catch(error => {})
  }

  const refetchArea = async (cityId: any) => {
    axiosInstance
      .get(apiConfigs.routes.areas.all(countryId?.toString() || '', cityId?.toString() || ''))
      .then(response => {
        setareasResponse(response.data)
      })
      .catch(error => {})
  }

  const [CategoriesS, setCategories] = useState<any>([])
  const { data: categoriesResponse } = useSWR(apiConfigs.routes.categories.all, fetcher.get)
  const [addresses, setAddresses] = useState<Address[] | undefined>([])

  const CategoriesId = initialData?.categories.map((category: any) => category.id)
  const SelectedCategories = categoriesResponse?.data.filter((category: any) => CategoriesId?.includes(category.id))
  const handleCountryChange = (newValue: any) => {
    const newCountryId = newValue?.id || null

    setCountryId(newCountryId) // Update state
    setCityId(null) // Clear city ID
    reset({
      ...watch(),
      country: newValue,
      city: null
    })

    // Trigger re-fetch for cities and areas
    if (newCountryId) {
      refetchCities(newCountryId)
    }
  }
  const handleCityChange = (newValue: any) => {
    // const newCityId = newValue?.id || null
    // setCityId(newCityId) // Update city state
    // reset({
    //   ...watch(),
    //   city: newValue
    // })

    // if (newCityId) {
    //   refetchArea(newCityId)
    // }
    console.log(newValue)
  }

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      email: '',
      mobile: '',
      status: false,
      isSubscriped: false,
      address: '',
      imageBase64: '',

      country: null,
      city: null,
      area: null,
      phoneExt: countries.find(country => country?.countryCallingCode == initialData?.phoneExt),
      phone: '',
      firstName: '',
      lastName: '',

      category: initialData?.categories || []
    }
  })

  useEffect(() => {
    if (initialData) {
console.log(initialData?.categories)
      reset({
        ...initialData,

        address: initialData.address || '',

        aboutUs: initialData.aboutUs || '',
        aboutUsForeign: initialData.aboutUsForeign || '',
        status: initialData.status ? true : false,
        city: citiesResponse?.data?.find((item: any) => initialData?.cityId == item?.id) || null,
        country: countriesResponse?.data?.data?.find((item: any) => initialData?.countryId == item?.id) || null,
        area: initialData.area ?? undefined,
        isSubscriped: initialData.isSubscriped ?? false,
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        name: initialData.name || '',
        nameForeign: initialData.nameForeign || '',
        phoneExt: countries.find(country => country?.countryCallingCode == initialData?.phoneExt),
        phone: initialData.phone || '',
        category: initialData?.categories || [],
        subscriptionEndDate: initialData.subscriptionExpiryDate ? moment(initialData.subscriptionExpiryDate) : null,
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',

      })
      setLocations({
        lat: initialData?.latitude,
        lng: initialData?.longitude
      })
    }
  }, [initialData, reset, citiesResponse])

  const submit = (data: any) => {

    try {
      const formattedData = {
        ...data,
        role: 3,
        categories: data?.category?.map((item: any) => item.id),

        countryId: data.country?.id,
        cityId: data.city?.id,
        isCompany: true,
        isSubscriped: data.isSubscriped,
        subscriptionExpiryDate: data.isSubscriped ? moment(data.subscriptionEndDate).toISOString() : null,
        phoneExt: data.phoneExt?.countryCallingCode,
        username: `${data.firstName} ${data.lastName}`,
        latitude: `${locations?.lat}`,
        longitude: `${locations?.lng}`,
      }

      delete formattedData.category
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting dates:', error)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <Button variant='contained' type='submit'>
            {id ? 'Save Changes' : 'Add Company'}
          </Button>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='name' label='Name En' />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='nameForeign' label='Name Ar' />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='email' label='Email' />
                </Grid>
                {/* <Grid item xs={2}>
                  <CustomCountrySelect
                    options={countries as any}
                    control={control}
                    label='phone Ext'
                    name='phoneExt'
                    value={(watch('phoneExt') as any) || null}
                  />
                </Grid> */}
                <Grid item xs={6}>
                  <CustomTextField control={control} name='mobile' label='mobile' />
                </Grid>

                <Grid item xs={6}>
                  <CustomAutocomplete
                    options={categoriesResponse?.data || []}
                    getOptionLabel={(option: any) => option.name}
                    control={control}
                    label='Category'
                    name='category'
                    value={watch('category') || []}
                    defaultValue={watch('category') || []}
                    notUniqe
                    multiple
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomAutocomplete
                    options={countriesResponse?.data?.data || []}
                    getOptionLabel={(option: any) => option.name}
                    control={control}
                    label='Country'
                    name='country'
                    value={watch('country') || null}
                    handleChange={handleCountryChange}
                    isOptionEqualToValue={(option, value) => option.id === value?.id}
                  />
                </Grid>

                <Grid item xs={6}>
                {/* <CustomAutocompleteMulti
                  options={citiesResponse?.data || []}
                  getOptionLabel={(option: any) => option?.name}
                  control={control}
                  label='City'
                  name='city'
                  onChange={handleCityChange}
                  multiple
                  disabled={!countryId}
                  disableCloseOnSelect
                  defaultValue={watch('city')}
                  value={watch('city')}
                /> */}
                  <CustomAutocomplete
                    options={citiesResponse?.data || []}
                    getOptionLabel={(option: any) => option.name}
                    control={control}
                    label='City'
                    name='city'
                    value={watch('city') || null}
                    handleChange={handleCityChange}
                    isOptionEqualToValue={(option, value) => option.id === value?.id}
                    disabled={!countryId}
                  />
                </Grid>
                {/* <Grid item xs={6}>
              <CustomAutocomplete
                options={areasResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label="Area"
                name="area"
                value={watch('area') || null}
                onChange={(event, newValue) => {
                  reset({
                    ...watch(),
                    area: newValue
                  })
                }}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
                disabled={!cityId }
              />
            </Grid> */}
                <Grid item xs={6}>
                  <CustomTextField control={control} name='address' label='address' />
                </Grid>

                <Grid item xs={6}>
                  <CustomTextField control={control} name='aboutUs' label='about Us ' multiline rows={4} />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='aboutUsForeign' label='about Us   AR' multiline rows={4} />
                </Grid>

                {/* <Grid item xs={6}>
                  <CustomTextField control={control} name='notes' label='notes' multiline rows={4} />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='notesForeign' label='notes AR' multiline rows={4} />
                </Grid> */}
                <Grid item xs={6}>
                  <CustomSwitch control={control} label='Is Subscribed?' name='isSubscriped' />
                </Grid>

                <Grid item xs={6}>
                  {watch('isSubscriped') && (
                    <CustomDatePicker control={control} name='subscriptionEndDate' label='Subscription End Date' />
                  )}
                </Grid>
                <Grid item xs={6}>
                  <CustomSwitch control={control} label='Is Active?' name='status' />
                </Grid>
              </Grid>
            </>
          }
        />
        <CardContentContainer
          title='Company Admin'

          mainContent={
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <CustomTextField control={control} label='First Name' name='firstName' />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Last Name' name='lastName' />
              </Grid>

              <Grid item xs={2}>
                <CustomCountrySelect options={countries as any} control={control} label='phoneExt' name='phoneExt' />
              </Grid>
              <Grid item xs={4}>
                <CustomTextField control={control} label='Phone Number' name='phone' />
              </Grid>


            </Grid>
          }
        />
        <CardContentContainer
          title='Company Image'
          mainContent={<CustomFileInput control={control} name='imageBase64' initialValue={initialData?.imageUrl} />}
        />
        <CardContentContainer
          title='Company location'
          mainContent={
            <>
              <GoogleMapPicker locations={locations} setLocations={setLocations} />

              {locationError && <p className='text-red-500'>Please Pick a location of your company</p>}
            </>
          }
        />
      </form>
    </>
  )
}

export default ProvidersForm
