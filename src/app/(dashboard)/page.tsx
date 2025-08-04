"use client";
import React, { useEffect } from 'react';

import TopCustomers from '@/views/Dashboard/TopCustomers';
import CategoriesServices from '@/views/Dashboard/CategoriesServices';
import TopServices from '@/views/Dashboard/TopServices';
import StatCard from '@/views/Dashboard/StatCards';
import useSWR from 'swr';
import { fetcher } from '@/@core/utils/clientHelpers';
import { apiConfigs } from '@/configs/apiConfigs';

const App: React.FC = () => {

  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.Dashboard, fetcher.get)

    
  return (
    <div className="min-h-screen  text-white p-6 grid gap-6">
      <div className="grid grid-cols-6 gap-4">

    
        <StatCard data={response?.data}  />
      </div>

      <div className="grid grid-cols-6 gird gap-4">
        <TopCustomers data={response?.data} />
        <CategoriesServices categories={response?.data?.categoriesCount} services={response?.data?.servicesCount} topCategory={response?.data?.topCategory?.name} />
      </div>

      <TopServices data={response?.data} />
    </div>
  );
};

export default App;
