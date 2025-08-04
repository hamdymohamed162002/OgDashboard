import { Divider } from '@mui/material'
import Image from 'next/image'
import React from 'react'
interface TopServicesProps {
  data?: any
}
const TopServices: React.FC <TopServicesProps> = (
  {
    data 
  }

) => {
  const services = Array(8).fill({ name: 'Service Name', requests: '1.2k' })

  return (
    <div className='bg-[#312D4B] text-[#E7E3FCE5] rounded-lg shadow-md'>
      <div className='flex bg-[#3D3759] p-3  rounded-t-lg '>
        <div className='w-6/12 flex justify-between pe-4'>
          <p className='text-sm font-medium '>Top Services</p>
          <Divider sx={{ width: '2px' }} orientation='vertical' variant='middle' flexItem />
        </div>
        <div className='w-6/12'>
          <p className='text-sm font-medium '>Number of REQUESTS</p>
        </div>
      
      </div>
      {data?.topServices.map((service:any, index:number) => (
          <div key={index} className='border-t border-gray-700   p-3 flex items-center'>
            <div className='w-6/12 '>
            <div className='flex gap-2 items-center'>
<img alt='service' src={service?.imageUrl} width={55} height={40} />
<p className='text-sm font-medium '>{service?.name} </p>
            </div>

        
            </div>
            <div className='w-6/12'>
            <div className='flex gap-2 items-center'>
<Image alt='service' src='/images/main/Tools.png' width={24} height={24} />
            <p className='text-sm  text-[#E7E3FCB2] font-medium '>{
              service?.ordersCount}  </p>
            </div>
    
            </div>
          </div>
        ))}
    </div>
  )
}

export default TopServices
