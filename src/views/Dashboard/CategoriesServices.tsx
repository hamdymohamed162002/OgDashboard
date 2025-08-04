import Image from 'next/image';
import React from 'react';

interface CategoriesServicesProps {
  categories: number;
  services: number;
  topCategory: any;
}

const CategoriesServices: React.FC<CategoriesServicesProps> = ({ categories, services, topCategory }) => {
  return (
    // grid-rows-[auto,1fr]
<div className="grid grid-rows-2  lg:col-span-2 col-span-6  gap-4 h-full">
  {/* Top Row */}
  <div className="grid row-span-1 grid-cols-2 gap-4">
    <div className="bg-[#312D4B] text-[#E7E3FCE5] p-4 rounded-lg shadow-md">
      <Image alt="categories" src="/images/main/cate.png" width={40} height={40} />
      <h3 className="text-sm font-medium mt-4">Categories</h3>
      <p className="text-2xl font-medium mt-1">{categories}</p>
      <span className='text-[#E7E3FCB2] text-sm mt-3 block'  >Total number</span>
    </div>
    <div className="bg-[#312D4B] text-[#E7E3FCE5] p-4 rounded-lg shadow-md">
      <Image alt="categories" src="/images/main/services.png" width={40} height={40} />
      <h3 className="text-sm font-medium mt-4">Services</h3>
      <p className="text-2xl font-medium mt-1">{services}</p>
      <span className='text-[#E7E3FCB2] text-sm mt-3 block'  >Total number</span>
    </div>
  </div>

  {/* Bottom Row */}
  <div className="bg-[#312D4B] row-span-1  text-[#E7E3FCE5] p-4 flex flex-col justify-between rounded-lg shadow-md">
 <div>
 <h3 className="text-lg font-medium">Top categories</h3>
 <span className='text-[#E7E3FCB2] text-sm  block'  >The most engaged categories</span>
 </div>
    <p className="text-xl">{topCategory}</p>
  </div>
</div>

  

)
};

export default CategoriesServices;
