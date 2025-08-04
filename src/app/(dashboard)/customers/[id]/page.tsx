'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import UserForm from '../_components/UserForm'
import { toast } from 'react-toastify'
import Tabs from '@/components/Tabs'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'
import ContentPasteOutlinedIcon from '@mui/icons-material/ContentPasteOutlined'
import UserOrders from '../_components/UserOrders'
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined'
import UserTransactions from '../_components/UserTransactions'
import UserAddresses from '../_components/UserAddresses'
import BusinessIcon from '@mui/icons-material/Business'
import UserPointsTransactionsPage from '../_components/UserPointsTransactions'

const EditCustomer = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.customers.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const handleUpdateCustomer = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.customers.put(id as string), data)
      toast.success('Customer updated successfully')
      router.replace('/customers')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }

  return (
    <Tabs
      tabLabels={[
        { label: 'Information', Icon: <PeopleOutlinedIcon /> },
        { label: 'Assignments', Icon: <ContentPasteOutlinedIcon /> },
        { label: 'Transactions', Icon: <ListAltOutlinedIcon /> },
        { label: 'Addresses', Icon: <BusinessIcon /> },
        // { label: 'Points Transactions', Icon: <ListAltOutlinedIcon /> }
      ]}
      tabContents={[
        <UserForm initialData={response?.data} onSubmit={handleUpdateCustomer} />,
        <UserOrders />,
        <UserTransactions />,
        <UserAddresses />,
        // <UserPointsTransactionsPage />
      ]}
    />
  )
}

export default EditCustomer
