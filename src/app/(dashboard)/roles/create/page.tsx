'use client'
import { fetcher } from '@/@core/utils/clientHelpers';
import { apiConfigs } from '@/configs/apiConfigs';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import RoleForm from '../_components/RoleForm';

const CreateRolePage = () => {
  const router = useRouter();

  const handleCreateRole = async (roleData: any) => {
    try {
      await fetcher.post(apiConfigs.routes.roles.post, {
        ...roleData,
        titleAr: roleData.titleEn,
        titleFr: roleData.titleEn,
      })
      toast.success("Role created successfully")
      router.replace("/roles")
    } catch (error) {
      
      toast.error((error as any)?.message || "Error creating role")
    }
  }
  return (
    <RoleForm onSubmit={handleCreateRole} />
  )
}

export default CreateRolePage
