import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import DeleteIcon from '@mui/icons-material/Delete'
import { z } from "zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material'
import { Dispatch, SetStateAction, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Switch, FormControlLabel } from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
export interface ServiceIssue {
  name: string
  nameForeign: string
  description: string
  descriptionForeign: string
  availableForCustomer: boolean
}
const serviceIssueSchema = z.object({
  nameForeign: z
    .string()
    .min(2, "Name in Arabic is required")
    .max(50, "Name in Arabic must not exceed 50 characters"),
  name: z
    .string()
    .min(2, "Name in English is required")
    .max(50, "Name in English must not exceed 50 characters"),
  descriptionForeign: z
    .string()
    .min(1, "Description in Arabic is required")
    .max(250, "Description in Arabic must not exceed 250 characters"),
  description: z
    .string()
    .min(1, "Description in English is required")
    .max(250, "Description in English must not exceed 250 characters"),
  availableForCustomer: z.boolean(),
});
export const ServiceIssueTable = ({
  serviceIssues,
  setServiceIssues
}: {
  serviceIssues: ServiceIssue[] | undefined
  setServiceIssues: Dispatch<SetStateAction<ServiceIssue[] | undefined>>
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
            <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {serviceIssues &&
            serviceIssues.length > 0 &&
            serviceIssues?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.nameForeign}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.descriptionForeign}</TableCell>
                <TableCell>
                  <IconButton
                    color='error'
                    onClick={() => {
                      setServiceIssues(prevItems => (prevItems ? prevItems.filter((_, i) => i !== index) : []))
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

export const ServiceIssueDialoge = ({
  isDialogeOpen,
  setIsDialogeOpen,
  serviceIssues,
  setServiceIssues,
}: {
  isDialogeOpen: boolean;
  setIsDialogeOpen: Dispatch<SetStateAction<boolean>>;
  serviceIssues: ServiceIssue[] | undefined;
  setServiceIssues: Dispatch<SetStateAction<ServiceIssue[] | undefined>>;
}) => {
  const { control, getValues, setValue,handleSubmit } = useForm({resolver: zodResolver(serviceIssueSchema),
    defaultValues: {
      name: '',
      nameForeign: '',
      description: '',
      descriptionForeign: '',
      availableForCustomer: true,
    },
  });

  const handleAddServiceIssue = async () => {
    await setServiceIssues((prevItems) =>
      prevItems ? [...prevItems, getValues()] : [getValues()]
    );
    setIsDialogeOpen(false);
  };

  const submit=()=>{
    handleAddServiceIssue()
  }
  return (
    <Dialog open={isDialogeOpen} onClose={() => setIsDialogeOpen(false)}>
      <DialogTitle>Add Service Issue</DialogTitle>

    <DialogContent sx={{ width: 400 }}>
        <Grid container spacing={2} p={2}>
          <Grid item xs={12}>
            <CustomTextField control={control} label="Name AR" name="nameForeign" />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField control={control} label="Name EN" name="name" />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField
              control={control}
              label="Description Ar"
              name="descriptionForeign"
              multiline
              rows={3}
            />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField
              control={control}
              label="Description EN"
              name="description"
              multiline
              rows={3}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  defaultChecked
                  onChange={(e) => setValue('availableForCustomer', e.target.checked)}
                />
              }
              label="Available for Customer"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setIsDialogeOpen(false)} color="primary">
          Cancel
        </Button>
        <Button color="primary" variant="contained" onClick={handleSubmit(submit)}>
          Add
        </Button>
      </DialogActions>
   
    </Dialog>
  );
};

const ServiceIssues = ({
  serviceIssues,
  setServiceIssues
}: {
  serviceIssues: ServiceIssue[] | undefined
  setServiceIssues: Dispatch<SetStateAction<ServiceIssue[] | undefined>>
}) => {
  const [isDialogeOpen, setIsDialogeOpen] = useState(false)

  return (
    <>
      <Button variant='outlined' onClick={() => setIsDialogeOpen(true)}>
        Add Service Issue
      </Button>
      {serviceIssues && serviceIssues.length > 0 && (
        <ServiceIssueTable serviceIssues={serviceIssues} setServiceIssues={setServiceIssues} />
      )}
      <ServiceIssueDialoge
        isDialogeOpen={isDialogeOpen}
        setIsDialogeOpen={setIsDialogeOpen}
        serviceIssues={serviceIssues}
        setServiceIssues={setServiceIssues}
      />
    </>
  )
}

export default ServiceIssues
