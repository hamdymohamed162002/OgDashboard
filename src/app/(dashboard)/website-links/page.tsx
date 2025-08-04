'use client'
import CardContentContainer from '@/@core/components/mui/CardContentContainer'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Grid, TextField } from '@mui/material'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useSWR from 'swr'

const WebsiteLinksSettingsPage = () => {
  const [faceState, setFaceState] = useState('')
  const [youtubeState, setYoutubeState] = useState('')
  const [instaState, setInstaState] = useState('')
  const [xState, setXState] = useState('')

  const { data: facebook } = useSWR(apiConfigs.routes.applicationSetting.get('social_facebook'), fetcher.get, {
    revalidateOnFocus: false
  })
  const { data: youtube } = useSWR(apiConfigs.routes.applicationSetting.get('social_youtube'), fetcher.get, {
    revalidateOnFocus: false
  })
  const { data: insta } = useSWR(apiConfigs.routes.applicationSetting.get('social_instagram'), fetcher.get, {
    revalidateOnFocus: false
  })
  const { data: x } = useSWR(apiConfigs.routes.applicationSetting.get('social_x'), fetcher.get, {
    revalidateOnFocus: false
  })

  useEffect(() => {
    setFaceState(facebook && facebook?.succeeded ? facebook.data?.value : '')
  }, [facebook])

  useEffect(() => {
    setYoutubeState(youtube && youtube?.succeeded ? youtube.data?.value : '')
  }, [youtube])

  useEffect(() => {
    setInstaState(insta && insta?.succeeded ? insta.data?.value : '')
  }, [insta])

  useEffect(() => {
    setXState(x && x?.succeeded ? x.data?.value : '')
  }, [x])

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    try {
      const facebookRes = await fetcher.put(apiConfigs.routes.applicationSetting.put('social_facebook'), {
        value:faceState,
        valueForeign:faceState
      })
      const youtubeRes = await fetcher.put(apiConfigs.routes.applicationSetting.put('social_youtube'), {
        value:youtubeState,
        valueForeign:youtubeState
      })
      const instaRes = await fetcher.put(apiConfigs.routes.applicationSetting.put('social_instagram'), 
    {
      value:instaState,
      valueForeign:instaState
    })
      const xRes = await fetcher.put(apiConfigs.routes.applicationSetting.put('social_x'), {
        value:xState,
        valueForeign:xState
      })

      if (facebookRes.succeeded || youtubeRes.succeeded || instaRes.succeeded || xRes.succeeded) {
        toast.success('Saved Successfully')
      } else {
        toast.error('Error while saving')
      }
    } catch (error) {
      toast.error('Error while saving')
    }
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-2' autoComplete='off'>
      <CardContentContainer
        title='Social Media Links'
        mainContent={
          <Grid container spacing={3} className='mb-4'>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label='Instagram Link'
                value={instaState}
                onChange={e => setInstaState(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label='Facebook Link'
                value={faceState}
                onChange={e => setFaceState(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label='YouTube Link'
                value={youtubeState}
                onChange={e => setYoutubeState(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label='X Link' value={xState} onChange={e => setXState(e.target.value)} />
            </Grid>
          </Grid>
        }
      />

      <Grid container spacing={2} className='mt-2'>
        <Grid item xs={2}>
          <Button type='submit' variant='contained'>
            Save Changes
          </Button>
        </Grid>
      </Grid>
    </form>
  )
}

export default WebsiteLinksSettingsPage
