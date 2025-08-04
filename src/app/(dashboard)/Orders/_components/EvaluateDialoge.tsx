import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Dialog, DialogActions, DialogContent, Grid, IconButton } from '@mui/material'
import { toast } from 'react-toastify'
import AddressesForm from '../../addresses/_components/AddressesForm'
import useSWR, { KeyedMutator } from 'swr'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import { useForm, useWatch } from 'react-hook-form'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { use, useEffect, useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import EditIcon from '@mui/icons-material/Edit'
interface EvaluateDialogeProps {
  open: boolean
  onClose: () => void
  orderId: string
  mutate: KeyedMutator<any>
  serviceId: string
}
import { GridColDef } from '@mui/x-data-grid'

const hardCodedColumns: GridColDef<any>[] = [
  {
    flex: 1,
    field: 'id',
    headerName: 'ID',
    minWidth: 100
  },
  {
    flex: 1,
    field: 'name',
    headerName: 'name',
    minWidth: 300
  },
  {
    flex: 1,
    field: 'nameForeign',
    headerName: 'Name AR',
    minWidth: 150
  },

  {
    flex: 1,
    field: 'price',
    headerName: ' Price',
    minWidth: 200,
    editable: true,
    renderCell: (params: any) => {
      return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {params.value ?? '_ _ _'}
        
            <IconButton
              onClick={() => {
                params.api.startCellEditMode({ id: params.id, field: params.field })
              }}
              style={{ marginLeft: '8px' }}
            >
              <EditIcon sx={{ fontSize: '8px' }} />
            </IconButton>
        
        </div>
      )
    }
  }
]
export const EvaluateDialoge = ({ open, onClose, orderId, mutate, serviceId }: EvaluateDialogeProps) => {
  const [loading, setLoading] = useState(false)
  const [serviceProcedures, setServiceProcedures] = useState<any[]>([])
  const { control, handleSubmit } = useForm()
  const [TotalPrice, setTotalPrice] = useState(0)
  const watch = useWatch({ control })
  const { data: serviceIssuesResponse, isLoading: isServiceIssuesLoading } = useSWR(
    apiConfigs.routes.serviceIssues.all(serviceId),
    fetcher.get
  )
  const { data: serviceProceduresResponse, isLoading: isServiceProceduresLoading } = useSWR(
    apiConfigs.routes.serviceProcedures.all(serviceId),
    fetcher.get
  )

  const submit = async (data: any) => {
    setLoading(true)
    try {
      await fetcher.put(apiConfigs.routes.assignments.evaluate(orderId), {
        ...data,
        serviceIssuesList: data?.serviceIssues?.map((item: any) => item.id),
        proceduresList: serviceProcedures
      })
      setLoading(false)
      toast.success('Assignment evaluated Successfully')
      mutate()
      onClose()
    } catch (error) {
      setLoading(false)
      toast.error('Something went wrong')
    }
  }
  useEffect(() => {
    setServiceProcedures(watch?.serviceProcedures)
  }, [watch])
  const HandleUpdateRow = async (data: any) => {
    const updatedServiceProceduresIndex = serviceProcedures.findIndex(item => item.id === data.id)
    const updatedServiceProcedures = [...serviceProcedures]
    updatedServiceProcedures[updatedServiceProceduresIndex] = data
    console.log('Updated Service Procedures:', updatedServiceProcedures)
    setServiceProcedures(updatedServiceProcedures)
  }

  useEffect(() => {
    const TotalPricee = serviceProcedures?.reduce((acc, item) => {
      return +acc + +item.price
    }, 0)
    setTotalPrice(TotalPricee)
  }, [serviceProcedures])
  return (
    <Dialog open={open} maxWidth={'md'} onClose={onClose} component={'form'} onSubmit={handleSubmit(submit)}>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <CustomTextField
              control={control}
              name='estimatedTime'
              label='Estimated Time'
              type='number'
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid item xs={12}>
            <CustomAutocomplete
              control={control}
              label='Service Issues'
              name='serviceIssues'
              options={serviceIssuesResponse?.data || []}
              loading={isServiceIssuesLoading}
              getOptionLabel={(option: any) => option.name}
              multiple
            />
          </Grid>
          <Grid item xs={12}>
            <CustomAutocomplete
              control={control}
              label='Service Procedures'
              name='serviceProcedures'
              options={serviceProceduresResponse?.data || []}
              loading={isServiceProceduresLoading}
              getOptionLabel={(option: any) => option.name}
              multiple
            />
          </Grid>

          <DataGrid
  
            className='border-transparent'
            rows={serviceProcedures || []} // Paginated rows for the current page
            columns={hardCodedColumns}
            checkboxSelection={false}
            pagination={true}
            pageSizeOptions={[10, 20, 50]}
            disableRowSelectionOnClick
            paginationMode='client' // Client-side pagination
            autoHeight
            getRowId={row => row?.id} // Custom ID for each row
            processRowUpdate={HandleUpdateRow} // Handle row update
            isCellEditable={params => params.row.editable} // Control editability dynamically
            components={{ Pagination: ()=>(
              <div className='flex me-12'>
              <h3>Total Price: {TotalPrice} KWD</h3>
            </div>
            ) }}
            onRowDoubleClick={(params: any) => {
           
                params?.api?.startCellEditMode({ id: params.id, field: params.field })
            
            }}
          />

        
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button disabled={loading} variant='contained' type='submit'>
          {loading ? 'Loading...' : 'Assign'}
        </Button>
        <Button type='button' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}
