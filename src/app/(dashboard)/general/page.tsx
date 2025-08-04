'use client'
import CustomTextField from '@/@core/components/CustomInputs/CustomTextField'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Card, CardContent, CardHeader, Divider, Grid } from '@mui/material'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import useSWR from 'swr'

const GeneralSettingsPage = () => {
  // ** Hooks
  const { data: androidVersion } = useSWR(apiConfigs.routes.applicationSetting.get('android_version'), fetcher.get, {
    revalidateOnFocus: false
  })
  const { data: iosVersion } = useSWR(apiConfigs.routes.applicationSetting.get('ios_version'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { control, handleSubmit, reset } = useForm()

  useEffect(() => {
    if (androidVersion?.data && iosVersion?.data) {
      reset({
        iosVersion: iosVersion?.data?.value,
        androidVersion: androidVersion?.data?.value
      })
    }
  }, [androidVersion?.data, iosVersion?.data])

  const onSubmit = async (data:any) => {
    const { androidVersion, iosVersion } = data

    await fetcher.put(apiConfigs.routes.applicationSetting.put('android_version'), {
      value: androidVersion
    })

    await fetcher.put(apiConfigs.routes.applicationSetting.put('ios_version'), {
      value: iosVersion  
    })
  }

  return (
    <Card>
      <CardHeader title='General Settings' />
      <CardContent>
        <Divider sx={{ mb: 10 }} />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <Grid item xs={6}>
              <CustomTextField label='Android Version' name='androidVersion' control={control} />
            </Grid>
            <Grid item xs={6}>
              <CustomTextField label='IOS Version' name='iosVersion' control={control} />
            </Grid>
            <Grid item xs={12}>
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

export default GeneralSettingsPage
