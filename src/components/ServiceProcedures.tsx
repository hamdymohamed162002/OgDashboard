import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { zodResolver } from '@hookform/resolvers/zod'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  IconButton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material'
import { Dispatch, SetStateAction, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
const serviceProcedureSchema = z.object({
  name: z
    .string()
    .min(2, "Name in English is required")
    .max(50, "Name in English must not exceed 50 characters"),
  nameForeign: z
    .string()
    .min(2, "Name in Arabic is required")
    .max(50, "Name in Arabic must not exceed 50 characters"),
  description: z
    .string()
    .min(1, "Description in English is required")
    .max(250, "Description in English must not exceed 250 characters"),
  descriptionForeign: z
    .string()
    .min(1, "Description in Arabic is required")
    .max(250, "Description in Arabic must not exceed 250 characters"),
  price: z
    .string()
    .min(0, "Price must be a non-negative number"),
  editable: z.boolean(),
});
export interface ServiceProcedure {
  name: string
  nameForeign: string
  description: string
  descriptionForeign: string
  editable: boolean
  price: number | string
}

export const ServiceProcedureTable = ({
  serviceProcedures,
  setServiceProcedures
}: {
  serviceProcedures: ServiceProcedure[] | undefined
  setServiceProcedures: Dispatch<SetStateAction<ServiceProcedure[] | undefined>>
}) => {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold' }}>Name EN</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Name AR</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Description EN</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Description AR</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Price</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {serviceProcedures &&
            serviceProcedures.length > 0 &&
            serviceProcedures?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.nameForeign}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.descriptionForeign}</TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell>
                  <IconButton
                    color='error'
                    onClick={() => {
                      setServiceProcedures(prevItems => (prevItems ? prevItems.filter((_, i) => i !== index) : []))
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export const ServiceProcedureDialoge = ({
  isDialogeOpen,
  setIsDialogeOpen,
  serviceProcedures,
  setServiceProcedures
}: {
  isDialogeOpen: boolean
  setIsDialogeOpen: Dispatch<SetStateAction<boolean>>
  serviceProcedures: ServiceProcedure[] | undefined
  setServiceProcedures: Dispatch<SetStateAction<ServiceProcedure[] | undefined>>
}) => {
  const { control, getValues,setValue,handleSubmit } = useForm({
    resolver: zodResolver(serviceProcedureSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      description: '',
      descriptionForeign: '',
      price: '',
      editable: true
    }
  })

  const handleAddServiceProcedure = async () => {
    await setServiceProcedures(prevItems => (prevItems ? [...prevItems, getValues()] : [getValues()]))
    setIsDialogeOpen(false)
  }
const submit=()=>{
  handleAddServiceProcedure()
}
  return (
    <Dialog open={isDialogeOpen} onClose={() => setIsDialogeOpen(false)}>
      <DialogTitle>Add Service Procedure</DialogTitle>

    <DialogContent sx={{ width: 400 }}>
        <Grid container spacing={2} p={2}>
          <Grid item xs={12}>
            <CustomTextField control={control} label='Name EN' name='name' />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField control={control} label='Name AR' name='nameForeign' />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField control={control} label='Description EN' name='description' multiline rows={3} />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField control={control} label='Description AR' name='descriptionForeign' multiline rows={3} />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField control={control} label='Price' name='price' type='number'    inputProps={{ min: 0 }}  />
          </Grid>
             <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            defaultChecked
                            onChange={(e) => setValue('editable', e.target.checked)}
                          />
                        }
                        label="Is editable"
                      />
                    </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setIsDialogeOpen(false)} color='primary'>
          Cancel
        </Button>
        <Button color='primary' variant='contained' onClick={handleSubmit(submit)}>
          Add
        </Button>
      </DialogActions>
    
    </Dialog>
  )
}

const ServiceProcedures = ({
  serviceProcedures,
  setServiceProcedures
}: {
  serviceProcedures: ServiceProcedure[] | undefined
  setServiceProcedures: Dispatch<SetStateAction<ServiceProcedure[] | undefined>>
}) => {
  const [isDialogeOpen, setIsDialogeOpen] = useState(false)

  return (
    <>
      <Button variant='outlined' onClick={() => setIsDialogeOpen(true)}>
        Add Service Procedure
      </Button>
      {serviceProcedures && serviceProcedures.length > 0 && (
        <ServiceProcedureTable serviceProcedures={serviceProcedures} setServiceProcedures={setServiceProcedures} />
      )}
      <ServiceProcedureDialoge
        isDialogeOpen={isDialogeOpen}
        setIsDialogeOpen={setIsDialogeOpen}
        serviceProcedures={serviceProcedures}
        setServiceProcedures={setServiceProcedures}
      />
    </>
  )
}

export default ServiceProcedures
