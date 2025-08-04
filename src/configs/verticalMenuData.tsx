// Type Imports

import { SystemPermissions } from '@/@core/hooks/useAuthorization'
import { usePendingAssignemtsCount } from '@/@core/hooks/usePendingAssignemntsCount'
import { useSession } from 'next-auth/react'

type VerticalMenuItem = {
  id?:number
  permission?: SystemPermissions
  label?: string
  href?: string
  icon?: JSX.Element | string
  active?: string[]
  nestedItems?: VerticalMenuItem[]
  indicationNumber?: number
  NoInAdmin?:boolean
}
declare module 'next-auth' {
  interface Session {
    user: {
      permissions: number[];
      companyId:any;
      roles:any[]
    };
  }
}


const verticalMenuData = (): VerticalMenuItem[] => {
  const { data: session } = useSession()
  let permissionsIds = session?.user?.permissions as number[]
  let IsNotAdmin = session?.user?.companyId as any

  const { count: pendingAssignmentsCount } = usePendingAssignemtsCount()


const verticalMenuData: VerticalMenuItem[] = [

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
        href: '/Containers',
           icon: '/images/icons/fluent-mdl2_product-variant.png',
        active: ['/Containers', '/Containers/*']
      },
      {
        id: 204,
        label: 'Products List',
        href: '/Products',
             icon: '/images/icons/fluent-mdl2_product.png',
        active: ['/Products', '/Products/*']
      },



    ]
  },

  {
    label: 'Variants ',
    nestedItems: [
      {
        id: 1004,
        label: 'Variants type',
        href: '/Variantstype',
                 icon: '/images/icons/iwwa_option.png',
        active: ['/Variantstype', '/Variantstype/*']
      },
      {
        id: 2704,
        label: 'Variants value',
        href: '/Variantsvalue',
              icon: '/images/icons/grommet-icons_checkbox-selected.png',
        active: ['/Variantsvalue', '/Variantsvalue/*']
      },

    ]
  },



  {
    label: ' Settings',
    nestedItems: [
      {
        id: 2004,
        label: 'Settings',
        href: '/setting',
                icon: '/images/icons/settings-2-line.png',
        active: ['/setting', '/setting/*']
      },

    ]
  }
];
const companyMenData: VerticalMenuItem[] = [
  {
    label: 'System',
    nestedItems: [
      {
        id: 104,
        label: 'Categories',
        href: '/categories',
        icon: 'ri-menu-search-line',
        active: ['/categories', '/categories/*']
      },
      {
        id: 204,
        label: 'Services',
        href: '/services',
        icon: 'ri-service-line',
        active: ['/services', '/services/*']
      },
      {
        id: 304,
        label: 'Assignments',
        href: '/assignments',
        icon: 'ri-receipt-line',
        active: ['/assignments', '/assignments/*'],
        indicationNumber: pendingAssignmentsCount !== 0 ? pendingAssignmentsCount : undefined
      },

      {
        id: 404,
        label: 'Transactions',
        href: '/transactions',
        icon: 'ri-exchange-funds-line',
        active: ['/transactions', '/transactions/*']
      },





      {
        id: 904,
        label: 'Addresses',
        href: '/addresses',
        icon: 'ri-community-line',
        active: ['/addresses', '/addresses/*']
      }
    ]
  },
]

const filterMenuByPermissions = (menu: VerticalMenuItem[], permissionsIds: number[]): VerticalMenuItem[] => {
  let ReturnData= menu
    .map(menuItem => {
      // Filter nested items based on permissionsIds
      const filteredNestedItems = menuItem?.nestedItems?.filter(nestedItem =>
      {
if(IsNotAdmin)
{
  return   permissionsIds?.includes(nestedItem.id!)
}
else {
  return   permissionsIds?.includes(nestedItem.id!) && !nestedItem?.NoInAdmin
}

      }
      ) || [];

      // Include the parent menu item only if it has filtered nested items
      if (filteredNestedItems.length > 0) {
        return {
          ...menuItem,
          nestedItems: filteredNestedItems,
        };
      }

      // Exclude the parent menu item if no nested items match
      return null;
    })
    .filter(Boolean) as VerticalMenuItem[]; // Remove null values

  return [


...ReturnData
  ] ;
};

  return filterMenuByPermissions(verticalMenuData, permissionsIds);
}

export default verticalMenuData
