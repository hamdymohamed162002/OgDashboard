import { useSession } from "next-auth/react"
import '@core/extensions/array.extensions'
import { useCallback } from "react";
export enum SystemPermissions {
  FullControl = 1,
  AdminPanel = 100,
  GameApp = 200,
  RolesManagment = 300,

  UsersManagment = 400,
  UsersCreate = 401,
  UsersUpdate = 402,
  UsersStatistics = 403,

  CategoriesManagment = 500,
  CategoriesCreate = 501,
  CategoriesUpdate = 502,

  QuestionsManagment = 600,
  QuestionsCreate = 601,
  QuestionsUpdate = 602,
  QuestionsStatusChange = 603,
}

const useAuthorization = () => {
  const session = useSession() as any;
  const user = session?.data?.user as any;
  const userPermissions = user?.roles?.selectMany((role: any) => role.permissions)?.map((permission: any) => permission.id) || [] as number[];

  const isAuthorizedTo: (permission: SystemPermissions) => boolean = useCallback((permission: SystemPermissions): boolean => {
    if (userPermissions.includes(SystemPermissions.FullControl)) return true;
    return userPermissions.includes(permission);
  }, [userPermissions])

  return { isAuthorizedTo }
}

export default useAuthorization
