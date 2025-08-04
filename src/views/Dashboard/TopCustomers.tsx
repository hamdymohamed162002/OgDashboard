import React from 'react';
interface TopCustomersProps {
 
  data?: any
}

const TopCustomers: React.FC<TopCustomersProps> = ({data}) => {
  const customers = Array(10).fill({ name: 'Siham Ananzeh', phone: '+965 97891678' });

  return (
    <div className="bg-[#312D4B] lg:col-span-4 col-span-6 text-[#E7E3FCE5] p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium mb-4">Top 10 Customers</h3>
   <div className='flex justify-between flex-wrap lg:w-10/12  lg:max-h-none max-h-96 overflow-scroll lg:overflow-hidden'>
   <ul className="space-y-4">
        {data?.topCustomers.map((customer:any, index:number) => (
          <li key={index} className="flex flex-col gap-2 mt-4">
            <span className='font-medium'>{customer?.phoneExt} {customer.phone} <span className='text-[#E7E3FCB2] text-xs'> {customer.firstName} {customer.lastName} { customer.lastName=="" && customer.lastName=="" ? "NO Name":""  }</span> </span>
            {/* <span className='text-[#E7E3FCB2]'>{customer?.phoneExt} {customer.phone}</span> */}
          </li>
        ))}
      </ul>
    
   </div>
    </div>
  );
};

export default TopCustomers;
