'use client'

import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import CouponsForm from '../_components/CouponsForm'
import { useState } from 'react'

const EditCouponPage = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.CouponsCollections.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })
  const [UsersData, setUsersData] = useState<any>([])
  const [Services, setServices] = useState<any>([])
  const [CategoriesS, setCategories] = useState<any>([])

  const [Users, setUsers] = useState<any>([])

  const handleUpdateCoupon = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.CouponsCollections.put(id as string), data)
      toast.success('Coupon updated successfully')
      router.replace('/CouponsCollections')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  const [allServices, setAllServices] = useState<boolean>(response?.data?.allServices)
  const [allCategories, setallCategorie] = useState<boolean>(response?.data?.allCategories)

  const [allUsers, setAllUsers] = useState<boolean>(response?.data?.allUsers)
  const { data: Serviceresponse, isLoading: isServiceFetching } = useSWR(apiConfigs.routes.services.list, fetcher.get)
  const { data: UsersResponse, isLoading: isUserFetching } = useSWR(apiConfigs.routes.customers.list, fetcher.get)
  const { data: Categories, isLoading: isCategoriesFetching } = useSWR(apiConfigs.routes.categories.list, fetcher.get)
  const ServicesId = response?.data?.services.map((service: any) => service.id)
  const UsersId = response?.data?.usersIds
  const CategoriesId = response?.data?.categories.map((category: any) => category.id)
  const SelectedServices = Serviceresponse?.data.filter((service: any) => ServicesId?.includes(service.id))
  const SelectedUsers = UsersResponse?.data.filter((user: any) => UsersId?.includes(user.id))
  const SelectedCategories = Categories?.data.filter((category: any) => CategoriesId?.includes(category.id))
console.log(UsersId,UsersResponse?.data,SelectedUsers)
  return (
    <>
      {response && Serviceresponse && UsersResponse && Categories && (
        <CouponsForm
          initialData={{
            ...response?.data,
            Services: SelectedServices || [],
            Users: SelectedUsers || [],
            Categories: SelectedCategories || [],
            allServices: response?.data?.allServices,
            allUsers: response?.data?.allUsers,
            allCategories: response?.data?.allCategories
          }}
          onSubmit={handleUpdateCoupon}
        />
      )}
    </>
  )
}

export default EditCouponPage
