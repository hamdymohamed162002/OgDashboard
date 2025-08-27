'use client'
import { useParams, useRouter } from 'next/navigation'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import useSWR from 'swr'
import { toast } from 'react-toastify'
import Link from 'next/link'
import { Grid } from '@mui/material'

const STATUS_MAP = {
  1: { text: 'New', color: 'bg-blue-100 text-blue-700' },
  2: { text: 'Under Processing', color: 'bg-yellow-100 text-yellow-700' },
  3: { text: 'Out For Delivery', color: 'bg-purple-100 text-purple-700' },
  4: { text: 'Completed', color: 'bg-green-100 text-green-700' },
  7: { text: 'Payment Failed', color: 'bg-red-100 text-red-700' },
  8: { text: 'Canceled', color: 'bg-gray-100 text-gray-700' },
  9: { text: 'Refunded', color: 'bg-pink-100 text-pink-700' }
}

const EditProductPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const { data: response, mutate } = useSWR(apiConfigs.routes.assignments.get(id as string), fetcher.get, {
    revalidateOnFocus: false
  })

  const statusInfo = STATUS_MAP[(response?.Data?.Status as keyof typeof STATUS_MAP) ?? 1] || STATUS_MAP[1]

  const handleUpdateProduct = async (data: any) => {
    try {
      await fetcher.put(apiConfigs.routes.Products.put(id as string), data)
      toast.success('Product updated successfully')
      router.replace('/products')
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unknown error occurred')
      }
    }
  }
  const handleChangeStatus = async (status: number, notes: string = '') => {
    try {
      await fetcher.patch(`/api/Orders/${id}/status`, { Status: status, Notes: notes })
      toast.success('Order status updated successfully')

      // Revalidate data after patch
      mutate(apiConfigs.routes.assignments.get(id as string))
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('Failed to update status')
      }
    }
  }
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <div className='p-6 -screen'>
          {/* Breadcrumb */}
          <div className='text-sm text-gray-500 mb-4'>
            Orders List / <span className='text-gray-800 font-medium'>View Order</span>
          </div>

          {/* Header */}
          <div className='flex items-center justify-between mb-6'>
            <div>
              <h1 className='text-xl font-semibold text-gray-800'>Order #{response?.Data?.Id}</h1>
              <div className='flex items-center mt-1 space-x-2'>
                <span className={`px-2 py-1 text-xs rounded-md ${statusInfo.color}`}>{statusInfo.text}</span>
                <span className='text-gray-400 text-sm'>
                  {response?.Data?.CreateDate && new Date(response?.Data?.CreateDate).toLocaleString()}
                </span>
              </div>
            </div>
            <div className='flex items-center space-x-3'>
              <button className='border border-yellow-400 text-yellow-500 px-4 py-2 rounded-md hover:bg-yellow-50'>
                Export
              </button>
              <button
                className='border border-red-400 text-red-500 px-4 py-2 rounded-md hover:bg-red-50'
                onClick={() => handleChangeStatus(8, 'Order canceled')}
              >
                Cancel
              </button>

                {response?.Data?.Status == 1 ? (
                  <button
                    className='border border-yellow-400 text-yellow-500 px-4 py-2 rounded-md hover:bg-yellow-50'
                    onClick={() => handleChangeStatus(2, 'Order moved to processing')}
                  >
                    Process
                  </button>
                ) : response?.Data?.Status == 2 ? (
                  <button
                    className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'
                    onClick={() => handleChangeStatus(3, 'Order is out for delivery')}
                  >
                    Out For Delivery
                  </button>
                ) : response?.Data?.Status == 3 ? (
                  <button
                    className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600'
                    onClick={() => handleChangeStatus(4, 'Order completed')}
                  >
                    Deliver
                  </button>
                ) : response?.Data?.Status == 4 ? (
                  <button
                    className='border border-gray-400 text-gray-500 px-4 py-2 rounded-md hover:bg-gray-50'
                    onClick={() => handleChangeStatus(9, 'Order archived')}
                  >
                    Refund
                  </button>
                ) : null}

            </div>
          </div>
        </div>

        {/* Order Details Card */}
        <div className='bg-white rounded-md shadow p-4 mb-6'>
          <h2 className='text-lg font-semibold text-gray-700 mb-4'>Order Details</h2>

          {/* ✅ Table */}
          <div className='overflow-x-auto border rounded-md mb-4'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='bg-gray-100 text-gray-700 text-sm'>
                  <th className='py-3 px-4 text-left font-semibold'>PRODUCT ID</th>
                  <th className='py-3 px-4 text-left font-semibold'>PRODUCT</th>
                  <th className='py-3 px-4 text-left font-semibold'>SELLING PRICE</th>
                  <th className='py-3 px-4 text-left font-semibold'>QUANTITY</th>
                </tr>
              </thead>
              <tbody>
                {response?.Data?.OrderDetails?.map((item: any) => (
                  <tr key={item.Id} className='border-t text-gray-700'>
                    <td className='py-3 px-4 text-blue-500 hover:underline cursor-pointer'>#{item.ProductId}</td>
                    <td className='py-3 px-4 flex items-center space-x-3'>
                      <img
                        src={item.Product?.Images?.[0] || 'https://via.placeholder.com/40'}
                        alt={item.Product?.Name}
                        className='w-10 h-10 object-cover rounded'
                      />
                      <div>
                        <p className='font-medium'>{item.Product?.Name}</p>
                        <p className='text-xs text-gray-500'>{item.Product?.NameForeign}</p>
                      </div>
                    </td>
                    <td className='py-3 px-4'>KWD {item.ProductPrice?.toFixed(3)}</td>
                    <td className='py-3 px-4'>{item.Quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Address & Customer Info */}
          <div className='overflow-x-auto border rounded-md mb-4'>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='bg-gray-100 text-gray-700 text-sm'>
                  <th className='py-3 px-4 text-left font-semibold'>Governorate </th>
                  <th className='py-3 px-4 text-left font-semibold'>Area</th>
                  <th className='py-3 px-4 text-left font-semibold'>Block</th>
                </tr>
              </thead>
              <tbody>
                <tr key={response?.Data?.Id} className='border-t text-gray-700'>
                  <td className='py-3 px-4  '>{response?.Data?.Governorate || '---'}</td>
                  <td className='py-3 px-4 flex response?.Datas-center space-x-3'>
                    <div>
                      <p className='font-medium'>{response?.Data?.Area || '---'}</p>
                    </div>
                  </td>

                  <td className='py-3 px-4'>{response?.Data?.Block || '---'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Price Summary */}
          <div className='flex justify-end border-t pt-4 text-sm'>
            <div className='space-y-1 text-gray-700'>
              <p>
                Subtotal: <span className='font-medium'>{response?.Data?.TotalAmount} KWD</span>
              </p>
              <p>
                Delivery Charge: <span className='font-medium'>{response?.Data?.DeliveryFee} KWD</span>
              </p>
              <p className='font-semibold'>
                Total: <span>{(response?.Data?.TotalAmount ?? 0) + (response?.Data?.DeliveryFee ?? 0)} KWD</span>
              </p>
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className='bg-white rounded-md shadow p-4'>
          <h2 className='text-lg font-semibold text-gray-700 mb-4'>Order Timeline</h2>
          <div className='relative space-y-6'>
            {/* Vertical Line */}
            <div className='absolute left-2 top-2 bottom-2 w-0.5 bg-gray-300'></div>

            {/* Step 1 */}
            <div className='flex items-start space-x-4 relative'>
              <div className='w-4 h-4 rounded-full bg-blue-500 mt-1 relative z-10'></div>
              <div>
                <p className='text-gray-700 font-medium'>Pending</p>
                <p className='text-sm text-gray-500'>Order created. Awaiting processing.</p>
                <p className='text-xs text-gray-400 mt-1'>
                  {response?.Data?.CreateDate && new Date(response?.Data?.CreateDate).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className='flex items-start space-x-4 relative'>
              <div
                className={`w-4 h-4 rounded-full mt-1 relative z-10 ${
                  response?.Data?.Status >= 2 ? 'bg-blue-500' : 'bg-gray-400'
                }`}
              ></div>
              <div>
                <p className={`font-medium ${response?.Data?.Status >= 2 ? 'text-gray-700' : 'text-gray-400'}`}>
                  Under Processing
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className='flex items-start space-x-4 relative'>
              <div
                className={`w-4 h-4 rounded-full mt-1 relative z-10 ${
                  response?.Data?.Status >= 3 ? 'bg-blue-500' : 'bg-gray-400'
                }`}
              ></div>
              <div>
                <p className={`font-medium ${response?.Data?.Status >= 3 ? 'text-gray-700' : 'text-gray-400'}`}>
                  Out For Delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </Grid>
    </Grid>
  )
}

export default EditProductPage
