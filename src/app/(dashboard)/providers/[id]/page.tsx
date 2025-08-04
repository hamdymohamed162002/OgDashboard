'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import ProvidersForm from '../_components/ProvidersForm'
import { toast } from 'react-toastify'
import Tabs from '@/components/Tabs'
import ProviderOrders from '../_components/ProviderOrders'
import ProviderTransactions from '../_components/ProviderTransactions'
import ProviderAddresses from '../_components/ProviderAddresses'
import BusinessIcon from '@mui/icons-material/Business'
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined'
import ContentPasteOutlinedIcon from '@mui/icons-material/ContentPasteOutlined'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'

const EditProvider = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.providers.get(id as string), fetcher.get)

  const handleUpdateProvider = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.providers.put(id as string), data)
      toast.success('Provider updated successfully')
      router.replace('/providers')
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
        // { label: 'Transactions', Icon: <ListAltOutlinedIcon /> },
        { label: 'Addresses', Icon: <BusinessIcon /> }
      ]}
      tabContents={[
        <ProvidersForm initialData={response?.data} onSubmit={handleUpdateProvider} />,
        <ProviderOrders />,
        // <ProviderTransactions />,
        <ProviderAddresses />
      ]}
    />
  )
}

export default EditProvider
