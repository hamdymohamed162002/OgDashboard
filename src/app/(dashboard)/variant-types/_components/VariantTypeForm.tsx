'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'

import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { FieldValues, set, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'
import moment from 'moment'
import { countries } from '@core/components/CustomInputs/jsonData'
import Link from 'next/link'
import axiosInstance from '@/@core/utils/axiosInstance'

import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import { GridColDef } from '@mui/x-data-grid'
import {
  Accordion,
  AccordionSummary,
  Card,
  CardHeader,
  Grid,
  Stack,
  TextField,
  Tooltip,
  Typography,
  AccordionDetails,
  Divider,
  MenuItem,
  InputAdornment
} from '@mui/material'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50)
})

type formType = z.infer<typeof formSchema>
const PaymentTypes = [
  { name: 'Visa / Master', id: 46 },
  { name: 'Kent', id: 55 }
]
const VariantTypeForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nameForeign: ''
    }
  })
  const [selectedId, setSelectedId] = useState(1)
  useEffect(() => {
    if (initialData) {
      console.log(initialData?.categories)
      reset({
        ...initialData
      })
      setSelectedId(initialData?.Type)
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      const formattedData = {
        ...data,
        Type: selectedId
      }

      delete formattedData.category
      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting dates:', error)
    }
  }


  const uiOptions = [
    {
      id: 'radio',
      title: 'Radio Buttons',
      description: 'Select one option from a list of choices',
      content: <div className='mt-2 text-sm'>◉ Variant Value</div>,
      type: 1
    },
    {
      id: 'icon',
      title: 'Button With Icon',
      description: 'Buttons with icon or Photo',
      content: (
        <div className='mt-2 flex items-center space-x-2'>
          <button className='flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors'>
            <div className='w-5 h-5 rounded-full bg-gray-600'></div>
            <span className='text-gray-800 font-medium'>Value</span>
          </button>
        </div>
      ),
      type: 2
    },
    {
      id: 'button',
      title: 'Button',
      description: 'Buttons',
      content: (
        <div className='mt-2'>
          <button className='bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg text-gray-800 font-medium transition-colors'>
            Value
          </button>
        </div>
      ),
      type: 3
    },
    {
      id: 'dropdown',
      title: 'Dropdown List',
      description: 'Compact dropdown menu for selection',
      content: (
        <div className='mt-2'>
          <div className='relative'>
            <div className='bg-[#F3F4F6] border border-[#0071BA] rounded-xl px-6 py-4 w-[251px] h-[54px] flex items-center justify-between'>
              <span className='text-[#111827] text-base font-normal'>Value</span>
              <svg 
                className='w-6 h-6 text-[#303336] transform rotate-90' 
                fill='none' 
                stroke='currentColor' 
                viewBox='0 0 24 24'
                style={{ transform: 'rotate(90deg)' }}
              >
                <path 
                  strokeLinecap='round' 
                  strokeLinejoin='round' 
                  strokeWidth={2} 
                  d='M9 5l7 7-7 7'
                  style={{ border: '2px solid #303336' }}
                />
              </svg>
            </div>
          </div>
        </div>
      ),
      type: 4
    },
    {
      id: 'swatch',
      title: 'Color Swatch',
      description: 'Visual color selection',
      content: (
        <div className='mt-2 flex items-center gap-2'>
          {['#FF4FD8', '#D49A6A', '#F2F877', '#0D0D52', '#C6C6C6'].map((color, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-full border-2  ${i === 0 ? 'border-[#0071BA]' : 'border-transparent'}`}
              style={{ padding: '4px' }}
            >
              <div className='rounded-full' style={{ backgroundColor: color, width: '100%', height: '100%' }}></div>
            </div>
          ))}
        </div>
      ),
      type: 5
    }
  ]
  return (
    <>
      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-search-bar :global(.MuiInputBase-root) {
            height: 32px !important;
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputLabel-root) {
            font-size: 0.75rem !important;
          }
          .mobile-search-bar :global(.MuiInputBase-input) {
            font-size: 0.75rem !important;
            padding: 6px 8px !important;
          }
        }
      `}</style>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex flex-col md:flex-row justify-between pb-2 gap-3'>
          <h3 className='text-xl md:text-2xl font-semibold'>{initialData ? `Variant Type ID #${initialData?.Id || ''}` : 'Create New Variant Type'}</h3>
          <div className='flex gap-2 flex-wrap'>
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              onClick={() => {
                reset()
                router.push('/variant-types')
              }}
              size='small'
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              Discard
            </Button>
            <Button 
              variant='contained' 
              type='submit'
              size='small'
              sx={{
                fontSize: '0.875rem',
                padding: '4px 12px',
                height: '32px',
                '@media (max-width: 768px)': {
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  height: '28px'
                }
              }}
            >
              {initialData ? 'Save' : 'Create'}
            </Button>
          </div>
        </Grid>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Variant Type Information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='Name' label='Variant Name (En)' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomTextField control={control} name='NameForeign' label='Variant Name (AR)' />
                </Grid>
                <Grid item xs={12}>
                  <CustomSwitch control={control} label='Variant Activation Status' name='Status' color="success" />
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Category Image'
          headerContent={
            <div className='w-full'>
              <div className='flex items-center justify-between w-full pl-6 text-[#303336] text-base md:text-lg font-medium'>
                Variant Type Selection
              </div>
            </div>
          }
          mainContent={
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
              {uiOptions.map(option => (
                <div
                  key={option.id}
                  className={`relative border rounded-md p-4 cursor-pointer transition-all ${
                    selectedId === option.type ? 'border-[#0071BA]' : 'border-[#C9CCCF]'
                  }`}
                  onClick={() => setSelectedId(option.type)}
                >
                  <div className='flex items-start'>
                    <div className='mt-3 mr-3 w-9 h-9 flex items-center justify-center'>
                      <div className='w-6 h-6 rounded-full border-2 border-[rgba(46,38,61,0.7)] flex items-center justify-center'>
                        {selectedId === option.type && (
                          <div className='w-3 h-3 rounded-full bg-[#0071BA]'></div>
                        )}
                      </div>
                    </div>
                    <div>
                      <div className='font-medium text-base text-[#303336]'>{option.title}</div>
                      <div className='text-sm text-[#60656C]'>{option.description}</div>
                      {option.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          }
        />
      </form>
    </>
  )
}

export default VariantTypeForm
