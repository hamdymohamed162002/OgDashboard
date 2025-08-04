import CustomFileInput from '@/@core/components/CustomInputs/CustomFileInput'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { zodResolver } from '@hookform/resolvers/zod'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material'
import { useEffect, useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import useSWR from 'swr'
import { z } from 'zod'

const formSchema = z.object({
  nameAr: z.string().min(1, 'Arabic Name is Required'),
  nameEn: z.string().min(1, 'English Name is Required'),
  logoBase64: z.string().optional().nullable(),
  fixedValue: z.string().optional().nullable(),
  percentage: z.string().optional().nullable(),
  paymentMethodCountries: z
    .array(
      z.object({
        id: z.number().optional(),
        titleEn: z.string().optional(),
        isoCode: z.string().optional()
      })
    )
    .optional()
})

type FormData = z.infer<typeof formSchema>

const PaymentMethodsForm = ({
  initialData,
  onSubmit,
  isLoading
}: {
  initialData: FieldValues
  onSubmit: (data: FieldValues) => void
  isLoading?: boolean
}) => {
  const {
    reset,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nameAr: '',
      nameEn: '',
      fixedValue: '1.1',
      logoBase64: '',
      percentage: '3%',
      paymentMethodCountries: []
    }
  })

  const [countryItems, setCountryItems] = useState<
    { id: number; isoCode: string; titleEn: string; fixedValue: string; percentage: string }[]
  >([])
  const [openDialog, setOpenDialog] = useState(false)
  const [newCountry, setNewCountry] = useState<{
    id: number
    isoCode: string
    fixedValue: string
    percentage: string
    titleEn: string
  }>({ id: 0, titleEn: '', isoCode: '', fixedValue: '', percentage: '' })

  // const {
  //   data: countriesOptions,
  //   isLoading: countriesIsLoading,
  //   mutate
  // } = useSWR(apiConfigs.routes.countries.all, fetcher.get)

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        fixedValue: initialData?.fixedValue?.toString(),
        percentage: initialData?.percentage?.toString(),
        paymentMethodCountries: initialData.paymentMethodCountries
      })
      setCountryItems(
        initialData.paymentMethodCountries?.map((item: any) => ({
          ...item,
          isoCode: item?.countryIsoCode,
          titleEn: item?.country?.titleEn
        }))
      )
    }
  }, [initialData])

  if (isLoading) {
    return (
      <Stack alignItems={'center'} justifyContent={'center'} width={'100%'} height={'100%'}>
        <CircularProgress />
      </Stack>
    )
  }

  const submit = (data: FieldValues) => {
    onSubmit({
      ...data,
      fixedValue: Number(data.fixedValue),
      percentage: data.percentage,
      paymentMethodCountries: countryItems
        ? countryItems.map(country => ({
            isoCode: country.isoCode,
            fixedValue: Number(country.fixedValue),
            percentage: country.percentage
          }))
        : []
    })
  }

  const handleDialogOpen = () => {
    setOpenDialog(true)
  }

  const handleDialogClose = () => {
    setOpenDialog(false)
  }

  const handleAddCountry = () => {
    setCountryItems(prevItems => [...prevItems, newCountry])
    setNewCountry({ id: 0, titleEn: '', isoCode: '', fixedValue: '', percentage: '' })
    handleDialogClose()
  }

  return (
    <>
      <form onSubmit={handleSubmit(submit)} autoComplete='off'>
        <Grid container spacing={3} className='mb-5 flex justify-between'>
          <Grid item xs={6}>
            <h3 className='text-2xl font-semibold'>Update Payment Method</h3>
          </Grid>
          <Grid item xs={2}>
            <Button fullWidth variant='contained' type='submit'>
              Save Changes
            </Button>
          </Grid>
        </Grid>
        <Card>
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Name Arabic' name='nameAr' />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Name English' name='nameEn' />
              </Grid>
              {/* <Grid item xs={6}>
                <CustomTextField control={control} label='Fixed Value' name='fixedValue' helperText='1.1 KWD' />
              </Grid>
              <Grid item xs={6}>
                <CustomTextField control={control} label='Percentage' name='percentage' helperText='3%' />
              </Grid> */}
              <Grid item xs={12}>
                {/* <Button variant='contained' onClick={handleDialogOpen}>
                  Add Country
                </Button> */}
                {countryItems.length > 0 && (
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 'bold' }}>Country Name</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Country Code</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Fixed Value</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Percentage</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {countryItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>{item.titleEn}</TableCell>
                            <TableCell>{item.isoCode}</TableCell>
                            <TableCell>{item.fixedValue}</TableCell>
                            <TableCell>{`${item.percentage}%`}</TableCell>
                            <TableCell>
                              <IconButton
                                color='error'
                                onClick={() => {
                                  setCountryItems(prevItems => prevItems.filter((_, i) => i !== index)) // Remove item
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
                )}
              </Grid>
              <Grid item xs={12}>
                <CustomFileInput
                  control={control}
                  label='Logo Image'
                  name='logoBase64'
                  initialValue={initialData?.logo}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </form>
      <Dialog open={openDialog} onClose={handleDialogClose}>
        <DialogTitle>Add Country</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} p={2}>
            {/* <Grid item xs={12}>
              <Autocomplete
                options={countriesOptions?.data || []}
                loading={countriesIsLoading}
                getOptionLabel={(option: { titleEn: string }) => option.titleEn}
                renderInput={params => <TextField {...params} label='Countries' />}
                // value={newCountry.country}
                onChange={(event, newValue: any) =>
                  setNewCountry({
                    ...newCountry,
                    id: newValue.id,
                    isoCode: newValue.isoCode,
                    titleEn: newValue.titleEns
                  })
                }
              />
            </Grid> */}
            <Grid item xs={6}>
              <TextField
                label='Fixed Value'
                value={newCountry.fixedValue}
                onChange={e => {
                  const value = e.target.value
                  if (/^\d*\.?\d*$/.test(value)) {
                    setNewCountry({ ...newCountry, fixedValue: value })
                  }
                }}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label='Percentage'
                value={newCountry.percentage}
                onChange={e => {
                  const value = e.target.value
                  if (/^\d*\.?\d*$/.test(value)) {
                    setNewCountry({ ...newCountry, percentage: value })
                  }
                }}
                fullWidth
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color='primary'>
            Cancel
          </Button>
          <Button
            onClick={handleAddCountry}
            color='primary'
            variant='contained'
            disabled={!newCountry.fixedValue || !newCountry.percentage || !newCountry.isoCode}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default PaymentMethodsForm
