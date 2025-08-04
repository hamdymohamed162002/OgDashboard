import Image from 'next/image'
import React from 'react'

interface StatCardProps {
  icon?: React.ReactNode
  data?: any
}

const StatCard: React.FC<StatCardProps> = ({ icon ,data}) => {
  return (
    <>
      <div
        className={`bg-[#312D4B] text-[#E7E3FCE5] p-3 rounded-lg shadow-md flex items-center justify-between col-span-6 lg:col-span-4`}
      >
        <div className=''>
          <h3 className='text-lg font-medium'>Total Number of Users</h3>
          <p className='text-5xl  mt-6'>{
            data?.totalNumberOfUsers
}</p>
        </div>
      </div>
      <div className={`bg-[#312D4B] text-[#E7E3FCE5] p-4 flex border-b-4 border-b-[#1DA1F2]  rounded-lg shadow-md  col-span-6 lg:col-span-1`}>
        <div>
          <div className='flex gap-3 items-center mb-2'>
            <div className='bg-[#8C57FF29] rounded-md p-2  w-10 h-10 '>
              <Image alt='ios' src='/images/main/app-store-line.png' width={24} height={24} />
            </div>
            <div className='font-medium text-2xl'>{
            data?.totalNumberOfUsersIos
}</div>
          </div>
          <div>
            <h3 className='text-sm '>IOS App</h3>
            <p className='text-sm text-[#E7E3FC66] '>Number of users</p>
          </div>
        </div>
        {icon && <div className='text-3xl'>{icon}</div>}
      </div>
      <div className={`bg-[#312D4B] text-[#E7E3FCE5] p-4 flex border-b-4 border-b-[#FFC333]  rounded-lg shadow-md  col-span-6 lg:col-span-1`}>
        <div>
          <div className='flex gap-3 items-center mb-2'>
            <div className='bg-[#FFB40029] rounded-md p-2  w-10 h-10 '>
              <Image alt='ios' src='/images/main/google-play-line.png' width={24} height={24} />
            </div>
            <div className='font-medium text-2xl'>{
            data?.totalNumberOfUsersAndroid
}</div>
          </div>
          <div>
            <h3 className='text-sm '>Android App </h3>
            <p className='text-sm text-[#E7E3FC66] '>Number of users</p>
          </div>
        </div>
        {icon && <div className='text-3xl'>{icon}</div>}
      </div>
      <div className={`bg-[#312D4B] text-[#E7E3FCE5] p-3 rounded-lg shadow-md flex items-center justify-between col-span-6`}>
      <div className=''>
          <h3 className='text-lg font-medium'>Revenue</h3>
          <p className='text-5xl  mt-6'>{
            data?.totalRevenue
}</p>
  
        </div>
      </div>
    </>
  )
}

export default StatCard
