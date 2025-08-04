'use client'
import { fetcher } from '@/@core/utils/clientHelpers';
import { apiConfigs } from '@/configs/apiConfigs';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import useSWR from 'swr';

import RoleForm from '../_components/RoleForm';

const EditRole = () => {
  const router = useRouter();
  const { id } = useParams()
  const { data: response } = useSWR(apiConfigs.routes.roles.get(id as string), fetcher.get, { revalidateOnFocus: false })


  const handleUpdateRole = async (roleData: any) => {
    try {
      await fetcher.put(apiConfigs.routes.roles.put(id as string), {
        ...response,
        ...roleData,
        titleAr: roleData.titleEn,
        titleFr: roleData.titleEn,
      })
      toast.success("Role updated successfully")
      router.replace("/roles")
    } catch (error) {
      toast.error("Error updating role")
    }
  }

  return (
    <RoleForm initialData={response?.data} onSubmit={handleUpdateRole} />
  )
}

export default EditRole
