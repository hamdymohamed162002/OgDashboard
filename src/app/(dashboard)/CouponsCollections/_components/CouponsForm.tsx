'use client'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import CustomCheckboxField from '@/@core/components/CustomInputs/CustomCheckbox'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Checkbox, FormControlLabel, Grid } from '@mui/material'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  titleForeign: z.string().min(1, 'Title (foreign) is required'),
  description: z.string().min(1, 'Description is required'),
  descriptionForeign: z.string().min(1, 'Description (foreign) is required'),
  Services: z
    .array(
      z.object({
        id: z.number(),
        name: z.string().min(1, 'Service name is required')
      })
    )
    .optional(), // Make Services optional
  Users: z
    .array(
      z.object({
        id: z.number(),
        name: z.string().min(1, 'User name is required')
      })
    )
    .optional(), // Make Users optional
  Categories: z
    .array(
      z.object({
        id: z.number(),
        name: z.string().min(1, 'Category  is required')
      })
    )
    .optional() // Make Users optional
})

const CouponsForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: any) => void }) => {
  const { id } = useParams()
  const [ServicesData, setServicesData] = useState<any>([])
  const [UsersData, setUsersData] = useState<any>([])
  const [Services, setServices] = useState<any>([])
  const [CategoriesS, setCategories] = useState<any>([])

  const [Users, setUsers] = useState<any>([])
  const [allServices, setAllServices] = useState<boolean>(initialData?.allServices)
  const [allCategories, setallCategorie] = useState<boolean>(initialData?.allCategories)

  const [allUsers, setAllUsers] = useState<boolean>(initialData?.allUsers)
  const { data: Serviceresponse, isLoading: isServiceFetching } = useSWR(apiConfigs.routes.services.list, fetcher.get)
  const { data: UsersResponse, isLoading: isUserFetching } = useSWR(apiConfigs.routes.customers.list, fetcher.get)
  const { data: Categories, isLoading: isCategoriesFetching } = useSWR(apiConfigs.routes.categories.list, fetcher.get)
  const ServicesId = initialData?.services.map((service: any) => service.id)
  const UsersId = initialData?.usersIds
  const CategoriesId = initialData?.categories.map((category: any) => category.id)
  const SelectedServices = Serviceresponse?.data.filter((service: any) => ServicesId?.includes(service.id))
  const SelectedUsers = UsersResponse?.data.filter((user: any) => UsersId?.includes(user.id))
  const SelectedCategories = Categories?.data.filter((category: any) => CategoriesId?.includes(category.id))

  const {
    reset,
    handleSubmit,
    control,
    formState: { isLoading }
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      titleForeign: '',
      description: '',
      descriptionForeign: '',
      Services: initialData?.Services || [],
      Users: initialData?.Users || [],
      Categories: initialData?.Categories || []
    }
  })

  useEffect(() => {
    console.log(SelectedCategories, SelectedServices, SelectedUsers)

    setServices(SelectedServices)
    setUsers(SelectedUsers)
    setCategories(SelectedCategories)
    if (initialData) {
      setAllServices(initialData?.allServices)
      setAllUsers(initialData?.allUsers)
      setallCategorie(initialData?.allCategories)
      reset({ ...initialData, Services: SelectedServices, Users: SelectedUsers, Categories: SelectedCategories })
    }
  }, [initialData])

  useEffect(() => {
    if (Serviceresponse) {
      const services = Serviceresponse?.data.map((service: any) => ({
        id: service.id,
        name: service.name
      }))
      setServicesData(services)
    }
    if (UsersResponse) {
      const users = UsersResponse?.data
        .filter((user: any) => user?.firstName && user?.lastName)
        .map((user: any) => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`
        }))
      setUsersData(users)
    }
  }, [Serviceresponse, UsersResponse])

  useEffect(() => {
    console.log(SelectedCategories, SelectedServices, SelectedUsers)
  }, [SelectedCategories, SelectedServices, SelectedUsers])

  const submit = (data: any) => {
    const transformedData = {
      title: data.title,
      titleForeign: data.titleForeign,
      description: data.description,
      descriptionForeign: data.descriptionForeign,
      servicesIds: data?.Services?.map((service: any) => service.id),
      usersIds: data?.Users?.map((user: any) => user.id),
      allUsers: allUsers,
      allServices: allServices,
      allCategories: allCategories,
      categoriesIds: data?.Categories?.map((service: any) => service.id)
    }
    onSubmit(transformedData)
  }

  useEffect(() => {
    console.log(UsersData)
  }, [UsersData])
  return (
    <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title={id ? 'Update Collection' : 'Add New Collection'}
        mainContent={
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Title EN' name='title' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Title AR' name='titleForeign' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Description EN' name='description' />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField control={control} label='Description AR' name='descriptionForeign' />
            </Grid>
            <Grid item xs={12}>
              <div className='flex gap-1 items-center'>
                <Checkbox
                  checked={allCategories}
                  onChange={e => {
                    setallCategorie(!allCategories)
                  }}
                />{' '}
                all Categories
              </div>
            </Grid>
            <Grid item xs={12}>
              <CustomAutocomplete
                options={Categories?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Categories'
                name='Categories'
                loading={isCategoriesFetching}
                defaultValue={CategoriesS}
                multiple
                disabled={allCategories}
              />
            </Grid>

            <Grid item xs={6}>
              <div className='flex gap-1 items-center'>
                <Checkbox
                  checked={allServices}
                  onChange={e => {
                    setAllServices(!allServices)
                  }}
                />{' '}
                all Services
              </div>
            </Grid>

            <Grid item xs={6}>
              <div className='flex gap-1 items-center'>
                <Checkbox
                  checked={allUsers}
                  onChange={e => {
                    setAllUsers(!allUsers)
                  }}
                />{' '}
                all Users
              </div>
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={ServicesData || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Services'
                name='Services'
                loading={isServiceFetching}
                defaultValue={Services}
                multiple
                disabled={allServices || allCategories}
              />
            </Grid>
            <Grid item xs={6}>
              <CustomAutocomplete
                options={UsersResponse?.data || []}
                getOptionLabel={(option: any) => option.name}
                control={control}
                label='Users'
                name='Users'
                loading={isUserFetching}
                defaultValue={Users}
                multiple
                disabled={allUsers}
              />
            </Grid>
            <Grid item xs={12}>
              <Button type='submit' variant='contained' disabled={isLoading}>
                {id ? 'Save Changes' : 'Add Collection'}
              </Button>
            </Grid>
          </Grid>
        }
      />
    </form>
  )
}

export default CouponsForm
