// Type Imports

import { SystemPermissions } from '@/@core/hooks/useAuthorization'

import { useSession } from 'next-auth/react'

type VerticalMenuItem = {
  id?: number
  permission?: SystemPermissions
  label?: string
  href?: string
  icon?: JSX.Element | string
  active?: string[]
  nestedItems?: VerticalMenuItem[]
  indicationNumber?: number
  NoInAdmin?: boolean
}
declare module 'next-auth' {
  interface Session {
    user: {
      permissions: number[]
      StoreId: any
      roles: any[]
      Token: string
    }
  }
}

const verticalMenuData = (): VerticalMenuItem[] => {
  const { data: session } = useSession()
  let permissionsIds = session?.user?.permissions as number[]
  let IsNotAdmin = session?.user?.StoreId as any



  let verticalMenuData: VerticalMenuItem[] = [
    {
      label: 'Products ',
      nestedItems: [
        {
          id: 104,
          label: 'Categories List',
          href: '/categories',
          icon: '/images/icons/cateogrylight.png',
          active: ['/categories', '/categories/*']
        },
        {
          id: 104,
          label: 'Containers List',
          href: '/containers',
          icon: '/images/icons/fluent-mdl2_product-variant.png',
          active: ['/containers', '/containers/*']
        },
        {
          id: 204,
          label: 'Products List',
          href: '/products',
          icon: '/images/icons/fluent-mdl2_product.png',
          active: ['/products', '/products/*']
        }
      ]
    },

    {
      label: 'Orders ',
      nestedItems: [
        {
          id: 3004,
          label: 'Orders List',
          href: '/orders',
          icon: '/images/icons/fluent-mdl2_product.png',
          active: ['/orders', '/orders/*']
        }
      ]
    },

    {
      label: 'Variants ',
      nestedItems: [
        {
          id: 1004,
          label: 'Variants type',
          href: '/variant-types',
          icon: '/images/icons/iwwa_option.png',
          active: ['/variant-types', '/variant-types/*']
        },
        {
          id: 2704,
          label: 'Variants value',
          href: '/variant-values',
          icon: '/images/icons/grommet-icons_checkbox-selected.png',
          active: ['/variant-values', '/variant-values/*']
        }
      ]
    },

    {
      label: ' Settings',
      nestedItems: [
        {
          id: 2004,
          label: 'Settings',
          href: '/settings',
          icon: '/images/icons/settings-2-line.png',
          active: ['/settings', '/settings/*']
        }
      ]
    }
  ]
 let AdminverticalMenuData: VerticalMenuItem[] = [
    {
      label: 'Customers List ',
      href: '/customers',
      active: ['/customers', '/customers/*'],
              icon: '/images/icons/user-3-line.png',
    },
    {
      label: 'Stores List ',
      href: '/stores',
      active: ['/stores', '/stores/*'],
              icon: '/images/icons/hugeicons_store-01.png',
    },
    {
      label: 'Orders List ',
      href: '/orders',
      active: ['/orders', '/orders/*'],
      icon: '/images/icons/fluent-mdl2_product.png',
    },

  ]
  console.log((session?.user as any)?.Type == 1 ? AdminverticalMenuData : verticalMenuData)

  const filterMenuByPermissions = (menu: VerticalMenuItem[], permissionsIds: number[]): VerticalMenuItem[] => {
    console.log('filterMenuByPermissions', menu)
    let ReturnData = menu
      .map(menuItem => {
        // Filter nested items based on permissionsIds
        const filteredNestedItems =
          menuItem?.nestedItems?.filter(nestedItem => {
            if (IsNotAdmin) {
              return permissionsIds?.includes(nestedItem.id!)
            } else {
              return permissionsIds?.includes(nestedItem.id!) && !nestedItem?.NoInAdmin
            }
          }) || []

        // Include the parent menu item only if it has filtered nested items
        if (filteredNestedItems.length > 0) {
          return {
            ...menuItem,
            nestedItems: filteredNestedItems
          }
        }

        // Exclude the parent menu item if no nested items match
        return null
      })
      .filter(Boolean) as VerticalMenuItem[] // Remove null values

    return [...ReturnData]
  }

  return (session?.user as any)?.Type == 1 ? AdminverticalMenuData : verticalMenuData
}

export default verticalMenuData
