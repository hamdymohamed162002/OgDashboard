import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import DeleteIcon from '@mui/icons-material/Delete'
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
import useSWR from 'swr'

export interface Address {
  countryId: number | string
  cityId: number | string
  areaId?: number | string
}

export const AddressTable = ({
  addresses,
  setAddresses
}: {
  addresses: Address[] | undefined
  setAddresses: Dispatch<SetStateAction<Address[] | undefined>>
}) => {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold' }}>Country ID</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>City ID</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Area ID</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {addresses &&
            addresses.length > 0 &&
            addresses?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.countryId}</TableCell>
                <TableCell>{item.cityId}</TableCell>
                <TableCell>{item?.areaId}</TableCell>
                <TableCell>
                  <IconButton
                    color='error'
                    onClick={() => {
                      setAddresses(prevItems => (prevItems ? prevItems.filter((_, i) => i !== index) : []))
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

export const AddressDialoge = ({
  isDialogeOpen,
  setIsDialogeOpen,
  addresses,
  setAddresses
}: {
  isDialogeOpen: boolean
  setIsDialogeOpen: Dispatch<SetStateAction<boolean>>
  addresses: Address[] | undefined
  setAddresses: Dispatch<SetStateAction<Address[] | undefined>>
}) => {
  const { control, watch, getValues, setValue } = useForm({
    defaultValues: {
      country: { id: 0, nameForeign: '' },
      city: { id: 0, nameForeign: '' },
      area: { id: 0, nameForeign: '' }
    }
  })

  const countryId = watch('country')?.id
  const cityId = watch('city')?.id
  const areaId = watch('area')?.id

  const { data: countriesResponse, isLoading: isCountiresLoading } = useSWR(
    apiConfigs.routes.countries.all,
    fetcher.get
  )
  const { data: citiesResponse, isLoading: isCitiesLoading } = useSWR(
    countryId > 0 ? apiConfigs.routes.cities.all(countryId.toString()) : null,
    fetcher.get
  )
  const { data: areasResponse, isLoading: isAreasLoading } = useSWR(
    countryId > 0 && cityId > 0 ? apiConfigs.routes.areas.all(countryId.toString(), cityId.toString()) : null,
    fetcher.get
  )
  const handleAddAddress = async () => {
    const data = getValues()
    await setAddresses(prevItems =>
      prevItems
        ? [...prevItems, { countryId: data.country.id, cityId: data.city.id, areaId: data.area?.id }]
        : [{ countryId: data.country.id, cityId: data.city.id, areaId: data.area?.id }]
    )
    setIsDialogeOpen(false)
  }

  return (
    <Dialog open={isDialogeOpen} onClose={() => setIsDialogeOpen(false)}>
      <DialogTitle>Add Address</DialogTitle>
      <DialogContent sx={{ width: 400 }}>
        <Grid container spacing={2} p={2}>
          <Grid item xs={12}>
            <CustomAutocomplete
              options={countriesResponse?.data || []}
              loading={isCountiresLoading}
              getOptionLabel={(option: any) => option.name}
              label='Countries'
              name='country'
              control={control}
              onChange={() => {
                // control._reset({ city: { id: 0, nameForeign: '' }, area: { id: 0, nameForeign: '' } })
                setValue('city', { id: 0, nameForeign: '' })
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <CustomAutocomplete
              options={citiesResponse?.data || []}
              loading={isCitiesLoading}
              getOptionLabel={(option: any) => option.name}
              label='Cities'
              name='city'
              control={control}
              disabled={countryId == 0}
            />
          </Grid>
          <Grid item xs={6}>
            <CustomAutocomplete
              options={areasResponse?.data || []}
              loading={isAreasLoading}
              getOptionLabel={(option: any) => option.name}
              label='Areas'
              name='area'
              control={control}
              disabled={cityId == 0 && areaId == 0}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setIsDialogeOpen(false)} color='primary'>
          Cancel
        </Button>
        <Button color='primary' variant='contained' onClick={handleAddAddress}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  )
}

const Addresses = ({
  addresses,
  setAddresses
}: {
  addresses: Address[] | undefined
  setAddresses: Dispatch<SetStateAction<Address[] | undefined>>
}) => {
  const [isDialogeOpen, setIsDialogeOpen] = useState(false)

  return (
    <>
      <Button variant='outlined' onClick={() => setIsDialogeOpen(true)}>
        Add Address
      </Button>
      {addresses && addresses.length > 0 && <AddressTable addresses={addresses} setAddresses={setAddresses} />}
      <AddressDialoge
        isDialogeOpen={isDialogeOpen}
        setIsDialogeOpen={setIsDialogeOpen}
        addresses={addresses}
        setAddresses={setAddresses}
      />
    </>
  )
}

export default Addresses
