'use client'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Card, CardContent, CardHeader, Divider, Grid } from '@mui/material'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import useSWR from 'swr'

const ContactSettingsPage = () => {
  const { data: phone } = useSWR(apiConfigs.routes.applicationSetting.get('support_phone'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { data: email } = useSWR(apiConfigs.routes.applicationSetting.get('support_email'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { data: whatsapp } = useSWR(apiConfigs.routes.applicationSetting.get('support_whatsapp'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { data: location } = useSWR(apiConfigs.routes.applicationSetting.get('support_location'), fetcher.get, {
    revalidateOnFocus: false
  })
  
  const { data: locationTitle } = useSWR(apiConfigs.routes.applicationSetting.get('support_location_title'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { control, handleSubmit, reset } = useForm<{
    email: string
 

    phone: string


    location: string

    whatsapp: string,
  
    
    locationTitle: string
    locationTitleAr: string

  }>({
    defaultValues: { phone: '', email: '', location: '', whatsapp: '',
   locationTitle: '' 
   ,
    locationTitleAr: ''

     }
  })

  useEffect(() => {
    if (phone && email && whatsapp && location)
      reset({
        phone: phone?.data?.value,
        email: email?.data?.value,
        location: location?.data?.value,
        whatsapp: whatsapp?.data?.value,
        locationTitle: locationTitle?.data?.value,
        locationTitleAr: locationTitle?.data?.valueForeign

      })
  }, [phone, email, location, whatsapp])

  const onSubmit = async (data: { email: string; phone: string; whatsapp: string; location: string
  locationTitle: string,
  locationTitleAr: string


   }) => {
    try {
      await fetcher.put(apiConfigs.routes.applicationSetting.put('support_phone'), {value:data.phone
        ,valueForeign:data.phone
      })
      await fetcher.put(apiConfigs.routes.applicationSetting.put('support_email'), {
        value:data.email,
        valueForeign:data.email
      })
      await fetcher.put(apiConfigs.routes.applicationSetting.put('support_location'), {
        value:data.location,
        valueForeign:data.location
      })
      await fetcher.put(apiConfigs.routes.applicationSetting.put('support_whatsapp'), {
        value:data.whatsapp,
        valueForeign:data.whatsapp
      })
      await fetcher.put(apiConfigs.routes.applicationSetting.put('location_title'), {
        value:data.locationTitle,
        valueForeign:data.locationTitleAr
      })
   
      toast.success('Data updated successfully')
    } catch (error) {
      toast.error('Error updatin data')
    }
  }

  return (
    <Card>
      <CardHeader title='Contact Settings'></CardHeader>
      <CardContent>
        <Divider sx={{ mb: 10 }} />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='phone' label='Phone' />
            </Grid>
          
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='whatsapp' label='Whatsapp' />
            </Grid>
         
      
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='location' label='Location' />
            </Grid>
         
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='email' label='Email' />
            </Grid>
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='locationTitle' label='Location Title' />
            </Grid>
            <Grid item xs={6} sm={6}>
              <CustomTextField control={control} name='locationTitleAr' label='Location Title AR' />
            </Grid>
            <Grid item xs={12} sm={12}>
              <Button type='submit' variant='contained'>
                Update
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default ContactSettingsPage
