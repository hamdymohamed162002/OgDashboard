'use client'

import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'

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

import Link from 'next/link'

import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CustomSwitch from '@/@core/components/CustomInputs/CustomSwitch'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CustomDataGrid from '@/@core/components/mui/DataGrid/DataGrid'
import CustomSearchBar from '@/@core/components/CustomInputs/CustomSearchBar'
import { GridColDef } from '@mui/x-data-grid'
import {

  Grid,
  Stack,
  TextField,
  Tooltip,

  InputAdornment
} from '@mui/material'
const formSchema = z.object({
  Name: z.string().min(3, 'Field is required').max(50),
  NameForeign: z.string().min(3, 'Field is required').max(50),
  Status: z.boolean().optional()
})

type formType = z.infer<typeof formSchema>

const CategoryForm = ({ initialData, onSubmit }: { initialData?: any; onSubmit: (data: FieldValues) => void }) => {
  const router = useRouter()
  const { id } = useParams()

  const columns: GridColDef[] = [
    { field: 'Id', headerName: 'CONTAINER ID', flex: 1 },
    {
      field: 'Name',
      headerName: 'CONTAINER NAME (EN)',
      flex: 1,
      renderCell: params => `${params.value} `
    },
    {
      field: 'CategoryIds',
      headerName: 'CATEGORY',
      flex: 1,
      renderCell: params => {
        // Since this is inside a category page, show the current category name
        if (initialData?.Name) {
          return (
            <div className='flex items-center gap-2'>
              <span>{initialData.Name}</span>
            </div>
          )
        }
        return '-'
      }
    },
    { field: 'Status', headerName: 'STATUS', flex: 1, renderCell: params => params.value ? <div className='bg-[#56CA0029] py-1 px-3 rounded-full text-[#56CA00] '>Active</div> : <div className='bg-[#E0E0E0] py-1 px-3 rounded-full text-[#8a8d93]'>Inactive</div> },
    {
      field: 'actions',
      headerName: 'ACTION',
      flex: 1,
      renderCell: params => (
        <Stack direction={'row'} gap={2}>
          {/* {isAuthorizedTo(SystemPermissions.UsersUpdate) && ( */}
          <Link href={`/containers/${params.row?.Id}`}>
            <Tooltip title='Show'>
              <VisibilityOutlinedIcon className='cursor-pointer' color='info' />
            </Tooltip>
          </Link>
          {/* )} */}
          <MoreVertIcon
            sx={{ cursor: 'pointer', color: '#6c757d' }}
          />
        </Stack>
      )
    }
  ]
  const [selectedContainers, setSelectedContainers] = useState<any[]>([])


  const [searchCriteria, setSearchCriteria] = useState({
    Data: {
      searchText: '',
      ...initialData ? { CategoryIds: [id]  } : null
    },
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: response,
    isLoading,
    mutate
  } = useSWR(apiConfigs.routes.Containers.filter, url => fetcher.post(url, searchCriteria))

  const updateSearchText = (text: string) => {
    if (text === searchCriteria.Data.searchText) return
    setSearchCriteria(prev => ({ ...prev, Data: { searchText: text }, pageIndex: 0 }))
  }

  const tableData = useMemo(() => {
    return response?.Data || []
  }, [response])

  useEffect(() => {
    mutate()
  }, [searchCriteria])



  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
    watch
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Name: '',
      NameForeign: '',
      Status: true
    }
  })
console.log(errors)
  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        Status: initialData.Status === 1 ? true : false
      })
    }
  }, [initialData, reset])

  const submit = (data: any) => {
    try {
      console.log('Submitting data:', selectedContainers)
      const selectedContainersIds = selectedContainers.map(container => container.Id)
      const formattedData = {
        ...data,
        Status: data.Status ? 1 : 0,
        ...(initialData ? null : { ContainersIds: selectedContainersIds })
      }

      onSubmit(formattedData)
    } catch (error) {
      console.error('Error formatting data:', error)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(submit)} className='space-y-2' autoComplete='off'>
        <Grid container className='flex justify-between pb-2'>
          <h3 className='text-2x  l font-semibold'>{initialData ? `Category ID #${initialData?.Id || ''}` : 'Create New Category'}</h3>
          <div className='flex gap-2'>
            <Button
              variant='outlined'
              color='secondary'
              type='button'
              onClick={() => {
                reset()
                router.push('/categories')
              }}
            >
              Discard
            </Button>
            <Button variant='contained' type='submit'>
              {initialData ? 'Save' : 'Create'}
            </Button>
          </div>
        </Grid>
        <CardContentContainer
          title='Company Information'
          headerContent={
            <div className=' w-full  '>
              <div className='flex items-center justify-between w-full  px-3 text-[#303336] text-lg font-medium'>
                Category information
              </div>
            </div>
          }
          headerContainerClassNames='flex items-center justify-between'
          headerContentContainerClassNames='flex items-center justify-end'
          mainContent={
            <>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='Name' label='Category Name (EN)' />
                </Grid>
                <Grid item xs={6}>
                  <CustomTextField control={control} name='NameForeign' label='Category Name (AR)' />
                </Grid>

                <Grid item xs={6}>
                  <CustomSwitch control={control} label='Category Activation Status' name='Status' color="success" />
                </Grid>
              </Grid>
            </>
          }
        />

        <CardContentContainer
          title='Company Image'
          headerContent={
            <div className=' w-full  '>
              <div className='flex items-center justify-between w-full  px-3 text-[#303336] text-lg font-medium'>
                Containers List
              </div>

              <div className='flex items-center justify-between w-full  px-3 mt-4'>
                <Grid item xs={4}>
                  <CustomSearchBar
                    placeholder="Search"
                    value={searchCriteria.Data.searchText}
                    onChange={updateSearchText}
                    fullWidth
                    size="small"
                  />
                </Grid>
                <div className='flex items-center gap-2'>
                  {
                    initialData?(
                                             <Button
                         variant='contained'
                         color='primary'
                         size='small'
                         onClick={() => router.push('/containers/create')}
                         sx={{
                           fontSize: '18px',
                           fontWeight: '400',
                           borderRadius: '8px',
                           padding: '6px 12px'
                         }}
                       >
                         Add Container
                       </Button>
                    ) : null
                  }

                  <Button
                    variant='outlined'
                    color='warning'
                    size='small'
                    // onClick={handleExport}
                    sx={{
                      fontSize: '18px',
                      fontWeight: '400',
                      borderRadius: '8px',
                      padding: '6px 12px'
                    }}
                  >
                    Export
                  </Button>

                  {/* {isAuthorizedTo(SystemPermissions.UsersCreate) && ( */}
                </div>
                {/* )} */}
              </div>
            </div>
          }
          mainContent={
            <CustomDataGrid
              className='border-transparent'
              rows={tableData}
              columns={columns}
              checkboxSelection={initialData? false :true}
              pagination={true}
              keepNonExistentRowsSelected={true} // ✅ This keeps selected rows across pages
              rowSelectionModel={selectedContainers.map(container => container.Id)}
              onRowSelectionModelChange={rowSelectionModel => {
                console.log('Row selection model changed:', rowSelectionModel)
                const selected = tableData.filter((item: any) => rowSelectionModel.includes(item.Id))

                const newSelected = selected.filter((item: any) => !selectedContainers.some(u => u.Id === item.Id))

                const deselectedIds = selectedContainers
                  .filter(container => !rowSelectionModel.includes(container.Id))
                  .map(container => container.Id)

                setSelectedContainers(prev => [
                  ...prev.filter(container => !deselectedIds.includes(container.Id)),
                  ...newSelected
                ])
              }}
              onPaginationModelChange={pagination => {
                setSearchCriteria(prev => ({ ...prev, pageIndex: pagination.page, pageSize: pagination.pageSize }))
              }}
              pageSizeOptions={[10, 20, 50]}
              paginationModel={{
                page: searchCriteria.pageIndex,
                pageSize: searchCriteria.pageSize
              }}
              loading={isLoading}
              disableRowSelectionOnClick
              paginationMode='server'
              filterMode='client'
              rowCount={response?.fullCount}
              onCellClick={(param, event) => {
                event.stopPropagation()
                event.defaultMuiPrevented = true
                return
              }}
              autoHeight
              getRowId={(row) => row.Id}
            />
          }
        />
      </form>
    </>
  )
}

export default CategoryForm
