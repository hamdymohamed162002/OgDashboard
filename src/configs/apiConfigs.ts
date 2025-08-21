
const baseUrl = process.env.NEXT_PUBLIC_BACKEND_BASEURL
// const baseUrl = 'https://gkrsnbng-55219.euw.devtunnels.ms/'
export const apiConfigs = {
  baseUrl,
  routes: {
    login: new URL('user/login', baseUrl).toString(),
    Dashboard: new URL('Home/Dashboard', baseUrl).toString(),
    transactions: {
      filter: new URL('OrderTransaction/filter', baseUrl).toString(),
      export: new URL('OrderTransaction/export', baseUrl).toString()
    },
    pointsTransactions: {
      filter: new URL('PointsTransactions/Filter', baseUrl).toString(),
      export: new URL('OrderTransaction/export', baseUrl).toString()
    },
    addresses: {
      filter: new URL('useraddress/filter', baseUrl).toString(),
      list: new URL('useraddress/list', baseUrl).toString(),
      all: new URL('useraddress/all', baseUrl).toString(),
      get: (id: string) => new URL(`useraddress/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`useraddress/${id}`, baseUrl).toString(),
      delete: (id: string) => new URL(`useraddress/${id}`, baseUrl).toString(),
      post: new URL('useraddress', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`useraddress/${id}/status`, baseUrl).toString(),
      user: (id: string) => new URL(`useraddress/user/${id}`, baseUrl).toString(),
      customer: (id: string) => new URL(`useraddress/customer/${id}`, baseUrl).toString(),
      ProviderAddresses: (id: string) => new URL(`useraddress/provider/${id}`, baseUrl).toString()
    },
    banners: {
      filter: new URL('banners/filter', baseUrl).toString(),
      list: new URL('banners/list', baseUrl).toString(),
      all: new URL('banners/all', baseUrl).toString(),
      get: (id: string) => new URL(`banners/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`banners/${id}`, baseUrl).toString(),
      post: new URL('banners', baseUrl).toString(),
      delete: (id: string) => new URL(`banners/${id}`, baseUrl).toString(),
      updateStatus: (id: string) => new URL(`banners/${id}/status`, baseUrl).toString()
    },
    ads: {
      filter: new URL('advs/filter', baseUrl).toString(),
      list: new URL('advs/list', baseUrl).toString(),
      all: new URL('advs/all', baseUrl).toString(),
      get: (id: string) => new URL(`advs/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`advs/${id}`, baseUrl).toString(),
      post: new URL('advs', baseUrl).toString(),
      delete: (id: string) => new URL(`advs/${id}`, baseUrl).toString(),
      updateStatus: (id: string) => new URL(`advs/${id}/status`, baseUrl).toString()
    },
       assignments: {
      all: new URL('order/all', baseUrl).toString(),
      delete: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      post: new URL('order', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`order/${id}/status`, baseUrl).toString(),
      evaluate: (id: string) => new URL(`order/${id}/evaluate`, baseUrl).toString(),
      filter: new URL('order/filter', baseUrl).toString(),
      Smartfilter: new URL('order/smart/filter', baseUrl).toString(),
      list: new URL('order/list', baseUrl).toString(),
      export: new URL('order/export', baseUrl).toString(),
      providers: (id: string) => new URL(`order/${id}/providers`, baseUrl).toString()
    },
    notifications: {
      filter: new URL('notifications/filter', baseUrl).toString(),
      list: new URL('notifications/list', baseUrl).toString(),
      all: new URL('notifications/all', baseUrl).toString(),
      get: (id: string) => new URL(`notifications/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`notifications/${id}`, baseUrl).toString(),
      post: new URL('notifications', baseUrl).toString(),
      delete: (id: string) => new URL(`notifications/${id}`, baseUrl).toString(),
      updateStatus: (id: string) => new URL(`notifications/${id}/status`, baseUrl).toString(),
      profile: new URL('notifications/profile/filter', baseUrl).toString()
    },
    faq: {
      filter: new URL('faq/filter', baseUrl).toString(),
      list: new URL('faq/list', baseUrl).toString(),
      all: new URL('faq/all', baseUrl).toString(),
      get: (id: string) => new URL(`faq/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`faq/${id}`, baseUrl).toString(),
      delete: (id: string) => new URL(`faq/${id}`, baseUrl).toString(),
      post: new URL('faq', baseUrl).toString()
    },
    countries: {
      filter: new URL('country/filter', baseUrl).toString(),
      list: new URL('country/list', baseUrl).toString(),
      all: new URL('country/all', baseUrl).toString(),
      get: (id: string) => new URL(`country/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`country/${id}`, baseUrl).toString(),
      delete: (id: string) => new URL(`country/${id}`, baseUrl).toString(),
      post: new URL('country', baseUrl).toString()
    },


    cities: {
      filter: new URL('city/filter', baseUrl).toString(),
      list: new URL('city/list', baseUrl).toString(),
      all: (countryId: string) => new URL(`city/all/${countryId}`, baseUrl).toString(),
      get: (id: string) => new URL(`city/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`city/${id}`, baseUrl).toString(),
      delete: (id: string) => new URL(`city/${id}`, baseUrl).toString(),
      post: new URL('city', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`city/${id}/status`, baseUrl).toString()
    },
    areas: {
      filter: new URL('api/Areas/filter', baseUrl).toString(),
      list: new URL('api/Areas/list', baseUrl).toString(),
      all:  new URL(`api/Areas`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Areas/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Areas/${id}`, baseUrl).toString(),
      delete: (id: string) => new URL(`api/Areas/${id}`, baseUrl).toString(),
      post: new URL('api/Areas', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Areas/${id}/status`, baseUrl).toString(),

      ByGovernorate: (countryId: string) => new URL(`api/Areas/ByGovernorate/${countryId}`, baseUrl).toString(),

    },
    categories: {
      all: new URL('api/Categories', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Categories/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Categories/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Categories/${id}`, baseUrl).toString(),
      post: new URL('api/Categories', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Categories/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Categories/filter', baseUrl).toString(),
      list: new URL('api/Categories', baseUrl).toString()
    },
       Containers: {
      all: new URL('api/Containers', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Containers/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Containers/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Containers/${id}`, baseUrl).toString(),
      post: new URL('api/Containers', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Containers/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Containers/filter', baseUrl).toString(),
      list: new URL('api/Containers', baseUrl).toString()
    },
     Products: {
      all: new URL('api/Products/all', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Products/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Products/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Products/${id}`, baseUrl).toString(),
      post: new URL('api/Products', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Products/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Products/filter', baseUrl).toString(),
      list: new URL('api/Products', baseUrl).toString()
    },
      Stores: {
      all: new URL('api/Stores/all', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Stores/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Stores/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Stores/${id}`, baseUrl).toString(),
      post: new URL('api/Stores', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Stores/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Stores/filter', baseUrl).toString(),
      list: new URL('api/Stores', baseUrl).toString()
    },
  VariantsTypes: {
      all: new URL('api/Variants', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Variants/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Variants/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Variants/${id}`, baseUrl).toString(),
      post: new URL('api/Variants', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Variants/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Variants/filter', baseUrl).toString(),
      list: new URL('api/Variants', baseUrl).toString()
    },
      VariantValues: {
      all: new URL('api/VariantValues', baseUrl).toString(),
      delete: (id: string) => new URL(`api/VariantValues/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/VariantValues/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/VariantValues/${id}`, baseUrl).toString(),
      post: new URL('api/VariantValues', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/VariantValues/${id}/status`, baseUrl).toString(),
      filter: new URL('api/VariantValues/filter', baseUrl).toString(),
      list: new URL('api/VariantValues', baseUrl).toString()
    },
Governorates: {
      all: new URL('api/Governorates', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Governorates/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Governorates/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Governorates/${id}`, baseUrl).toString(),
      post: new URL('api/Governorates', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Governorates/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Governorates/filter', baseUrl).toString(),
      list: new URL('api/Governorates', baseUrl).toString()
    },
    Blocks: {
      all: new URL('api/Blocks', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Blocks/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Blocks/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Blocks/${id}`, baseUrl).toString(),
      post: new URL('api/Blocks', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`api/Blocks/${id}/status`, baseUrl).toString(),
      filter: new URL('api/Blocks/filter', baseUrl).toString(),
      list: new URL('api/Blocks', baseUrl).toString(),
      ByArea: (areaId: string) => new URL(`api/Blocks/ByArea/${areaId}`, baseUrl).toString(),
    },
    assignments: {
      all: new URL('order/all', baseUrl).toString(),
      delete: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`order/${id}`, baseUrl).toString(),
      post: new URL('order', baseUrl).toString(),
      updateStatus: (id: string) => new URL(`order/${id}/status`, baseUrl).toString(),
      evaluate: (id: string) => new URL(`order/${id}/evaluate`, baseUrl).toString(),
      // filter: new URL('order/filter', baseUrl).toString(),
      list: new URL('order/list', baseUrl).toString(),
      export: new URL('order/export', baseUrl).toString(),
      providers: (id: string) => new URL(`order/${id}/providers`, baseUrl).toString()
    },
    paymentMethods: {
      all: new URL('PaymentMethods/all', baseUrl).toString(),
      delete: (id: string) => new URL(`PaymentMethods/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`PaymentMethods/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`PaymentMethods/${id}`, baseUrl).toString(),
      post: new URL('PaymentMethods', baseUrl).toString(),
      filter: new URL('PaymentMethods/filter', baseUrl).toString(),
      list: new URL('PaymentMethods/list', baseUrl).toString(),
      ChangeStatus :(id: string) => new URL(`PaymentMethods/${id}/Status`, baseUrl).toString(),
    },
    companies: {
      all: new URL('company/all', baseUrl).toString(),
      delete: (id: string) => new URL(`company/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`company/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`company/${id}`, baseUrl).toString(),
      post: new URL('company', baseUrl).toString()
    },
    roles: {
      all: new URL('roles/all', baseUrl).toString(),
      filter: new URL('roles/filter', baseUrl).toString(),
      delete: (id: string) => new URL(`roles/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`roles/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`roles/${id}`, baseUrl).toString(),
      post: new URL('roles', baseUrl).toString(),
      permissions: new URL('roles/permissions/list', baseUrl).toString()
    },
    users: {
      filter: new URL('user/filter', baseUrl).toString(),
      list: new URL('user/list', baseUrl).toString(),
      delete: (id: string) => new URL(`user/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`user/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`user/${id}`, baseUrl).toString(),
      post: new URL('user', baseUrl).toString(),
      all: new URL('user/all', baseUrl).toString(),
      export: new URL('user/export', baseUrl).toString(),
      roles: new URL (`/Roles/List`, baseUrl).toString()
    },
    customers: {
      filter: new URL('api/Customers/filter', baseUrl).toString(),
      list: new URL('api/Customers/list', baseUrl).toString(),
      delete: (id: string) => new URL(`api/Customers/${id}`, baseUrl).toString(),
      get: (id: string) => new URL(`api/Customers/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`api/Customers/${id}`, baseUrl).toString(),
      post: new URL('api/Customers', baseUrl).toString(),
      all: new URL('api/Customers/all', baseUrl).toString(),
      export: new URL('api/Customers/export', baseUrl).toString()
    },
    providers: {
      filter: new URL('provider/filter', baseUrl).toString(),
      list: new URL('provider/list', baseUrl).toString(),
      get: (id: string) => new URL(`provider/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`provider/${id}`, baseUrl).toString(),
      post: new URL('provider', baseUrl).toString(),
      all: new URL('provider/all', baseUrl).toString(),
      delete: (id: string) => new URL(`provider/${id}`, baseUrl).toString(),
      export: new URL('provider/export', baseUrl).toString()
    },
    Company: {
      filter: new URL('Company/filter', baseUrl).toString(),
      list: new URL('Company/list', baseUrl).toString(),
      get: (id: string) => new URL(`Company/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`Company/${id}`, baseUrl).toString(),
      post: new URL('Company', baseUrl).toString(),
      all: new URL('Company/all', baseUrl).toString(),
      delete: (id: string) => new URL(`Company/${id}`, baseUrl).toString(),
      export: new URL('Company/export', baseUrl).toString()
    },
    pointsLevels: {
      filter: new URL('pointslevel/filter', baseUrl).toString(),
      list: new URL('pointslevel/list', baseUrl).toString(),
      get: (id: string) => new URL(`pointslevel/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`pointslevel/${id}`, baseUrl).toString(),
      post: new URL('pointslevel', baseUrl).toString(),
      all: new URL('pointslevel/all', baseUrl).toString(),
      delete: (id: string) => new URL(`pointslevel/${id}`, baseUrl).toString(),
      export: new URL('pointslevel/export', baseUrl).toString()
    },
    pointsEarnMethods: {
      filter: new URL('pointsgetmethods/filter', baseUrl).toString(),
      list: new URL('pointsgetmethods/list', baseUrl).toString(),
      get: (id: string) => new URL(`pointsgetmethods/${id}`, baseUrl).toString(),
      put: (id: string) => new URL(`pointsgetmethods/${id}`, baseUrl).toString(),
      post: new URL('pointsgetmethods', baseUrl).toString(),
      all: new URL('pointsgetmethods/all', baseUrl).toString(),
      delete: (id: string) => new URL(`pointsgetmethods/${id}`, baseUrl).toString(),
      export: new URL('pointsgetmethods/export', baseUrl).toString()
    },
    applicationSetting: {
      put: (key: string) => new URL(`applicationsettings/${key}`, baseUrl).toString(),
      get: (key: string) => new URL(`applicationsettings/${key}`, baseUrl).toString(),
      list: new URL('applicationsettings/list', baseUrl).toString()
    },
    adminnotifications:{
      get: (id: string) => new URL(`admin-notifications`, baseUrl).toString(),

    }
  }
}
