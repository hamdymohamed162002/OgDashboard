'use client'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { useParams, useRouter } from 'next/navigation'
import useSWR from 'swr'
import CompanyForm from '../_components/CompanyForm'
import { toast } from 'react-toastify'
import Tabs from '@/components/Tabs'
import AssignmentsPageCompany from '../_components/AssignmentsPageCompany'
import ProviderTransactions from '../_components/AssignmentsPageCompany'
import ProviderAddresses from '../_components/ProviderAddresses'
import BusinessIcon from '@mui/icons-material/Business'
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined'
import ContentPasteOutlinedIcon from '@mui/icons-material/ContentPasteOutlined'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'
import ProvidersPage from '../_components/ProvidersPage'

const EditProvider = () => {
  const router = useRouter()
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.Company.get(id as string), fetcher.get)

  const handleUpdateProvider = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Company.put(id as string), data)
      toast.success('Company updated successfully')
      router.replace('/Compines')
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
        { label: 'Providers ', Icon: <ListAltOutlinedIcon /> },
        // { label: 'Addresses', Icon: <BusinessIcon /> }
      ]}
      tabContents={[
        <CompanyForm initialData={response?.data} onSubmit={handleUpdateProvider} />,
        <AssignmentsPageCompany id={id} />,
        <ProvidersPage   id={id}  />,
        // <ProviderAddresses />
      ]}
    />
  )
}

export default EditProvider
