'use client'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Button, CardActions, CardContent, Divider, Grid, Tab, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { EditorWrapper } from './_components/EditorWrapper'
import EditorControlled from './_components/EditorControlled'
import useSWR from 'swr'
import { apiConfigs } from '@/configs/apiConfigs'
import { fetcher } from '@/@core/utils/clientHelpers'
import { toast } from 'react-toastify'

const FooterSettingsPage = () => {
  const [value, setValue] = useState('about')
  const [arAbout, setArAbout] = useState('')
  const [enAbout, setEnAbout] = useState('')
  const [arTerms, setArTerms] = useState('')
  const [enTerms, setEnTerms] = useState('')
  const [arPrivacy, setArPrivacy] = useState('')
  const [enPrivacy, setEnPrivacy] = useState('')
  const [loading, setLoading] = useState(false)

  const { data: aboutUs } = useSWR(apiConfigs.routes.applicationSetting.get('about_us'), fetcher.get, {
    revalidateOnFocus: false
  })

  const { data: privacyAndPolicy } = useSWR(
    apiConfigs.routes.applicationSetting.get('privacy_and_policy'),
    fetcher.get,
    {
      revalidateOnFocus: false
    }
  )

  const { data: termsAndConditions } = useSWR(
    apiConfigs.routes.applicationSetting.get('terms_and_conditions'),
    fetcher.get,
    {
      revalidateOnFocus: false
    }
  )

  const handleTabsChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  useEffect(() => {
    if (aboutUs) {
      setArAbout(aboutUs.data.valueForeign)
      setEnAbout(aboutUs.data.value)
    }
  }, [aboutUs])

  useEffect(() => {
    if (termsAndConditions) {
      setArTerms(termsAndConditions.data.valueForeign)
      setEnTerms(termsAndConditions.data.value)
    }
  }, [termsAndConditions])

  useEffect(() => {
    if (privacyAndPolicy) {
      setArPrivacy(privacyAndPolicy.data.valueForeign)
      setEnPrivacy(privacyAndPolicy.data.value)
    }
  }, [privacyAndPolicy])

  const handelUpdateAbout = async () => {
    try {
      await fetcher.put(apiConfigs.routes.applicationSetting.put('about_us'), { value: enAbout, valueForeign: arAbout })
      toast.success('Data updated successfully')
    } catch (error) {
      toast.error('Error updatin data')
    }
  }

  const handelUpdateTerms = async () => {
    try {
      await fetcher.put(apiConfigs.routes.applicationSetting.put('terms_and_conditions'), {
        value: enTerms,
        valueForeign: arTerms
      })
      toast.success('Data updated successfully')
    } catch (error) {
      toast.error('Error updatin data')
    }
  }

  const handelUpdatePrivacy = async () => {
    try {
      await fetcher.put(apiConfigs.routes.applicationSetting.put('privacy_and_policy'), {
        value: enPrivacy,
        valueForeign: arPrivacy
      })
      toast.success('Data updated successfully')
    } catch (error) {
      toast.error('Error updatin data')
    }
  }

  return (
    <TabContext value={value}>
      <TabList
        variant='scrollable'
        scrollButtons={false}
        onChange={handleTabsChange}
        sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
      >
        <Tab value='about' label='About' />
        <Tab value='privacy' label='Privacy' />
        <Tab value='terms' label='Terms' />
      </TabList>

      <CardContent>
        <TabPanel value='about'>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                About
              </Typography>
              <EditorWrapper>
                <EditorControlled setValue={setEnAbout} data={aboutUs?.data?.value} placeholder='About English' />
              </EditorWrapper>
            </Grid>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                Arabic About
              </Typography>
              <EditorWrapper>
                <EditorControlled setValue={setArAbout} data={aboutUs?.data?.valueForeign} placeholder='About Arabic' />
              </EditorWrapper>
            </Grid>
          </Grid>
          <CardActions>
            <Button size='large' sx={{ mr: 2 }} variant='contained' onClick={handelUpdateAbout}>
              update about
            </Button>
          </CardActions>
        </TabPanel>

        <TabPanel value='privacy'>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                Privacy
              </Typography>
              <EditorWrapper>
                <EditorControlled
                  setValue={setEnPrivacy}
                  data={privacyAndPolicy?.data?.value}
                  placeholder='Privacy English'
                />
              </EditorWrapper>
            </Grid>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                Arabic Privacy
              </Typography>
              <EditorWrapper>
                <EditorControlled
                  setValue={setArPrivacy}
                  data={privacyAndPolicy?.data?.valueForeign}
                  placeholder='Privacy Arabic'
                />
              </EditorWrapper>
            </Grid>
          </Grid>
          <CardActions>
            <Button size='large' type='submit' sx={{ mr: 2 }} variant='contained' onClick={handelUpdatePrivacy}>
              update privacy
            </Button>
          </CardActions>
        </TabPanel>

        <TabPanel value='terms'>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                Terms
              </Typography>
              <EditorWrapper>
                <EditorControlled
                  setValue={setEnTerms}
                  data={termsAndConditions?.data?.value}
                  placeholder='Terms English'
                />
              </EditorWrapper>
            </Grid>
            <Grid item xs={12} sm={12}>
              <Typography gutterBottom variant='h6'>
                Arabic Terms
              </Typography>
              <EditorWrapper>
                <EditorControlled
                  setValue={setArTerms}
                  data={termsAndConditions?.data?.valueForeign}
                  placeholder='Terms Arabic'
                />
              </EditorWrapper>
            </Grid>
          </Grid>
          <CardActions>
            <Button size='large' type='submit' sx={{ mr: 2 }} variant='contained' onClick={handelUpdateTerms}>
              update terms
            </Button>
          </CardActions>
        </TabPanel>
      </CardContent>

      <Divider sx={{ m: '0 !important' }} />
    </TabContext>
  )
}

export default FooterSettingsPage
