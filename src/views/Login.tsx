'use client'

// React Imports
import { Suspense, useState } from 'react'

// Next Imports
import { useRouter, useSearchParams } from 'next/navigation'

// MUI Imports
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'

// Third-party Imports
import classnames from 'classnames'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'

// Type Imports
import type { Mode } from '@core/types'

// Component Imports
import Illustrations from '@components/Illustrations'

// Config Imports
import themeConfig from '@configs/themeConfig'
import { countries } from '@core/components/CustomInputs/jsonData'
// Hook Imports
import { SubmitHandler, useForm } from 'react-hook-form'
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'
import { LoginFormType, loginValidationSchema } from '@/@core/validations/Login'
import Image from 'next/image'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'
import { toast } from 'react-toastify'
import MainLogo from '@/@core/svg/MainLogo'
import Logo from '@/@core/svg/Logo'
import { Autocomplete, Box, CircularProgress, Grid } from '@mui/material'
import CustomCountrySelect from '@/@core/components/CustomInputs/PhoneExt'

const LoginV2 = ({ mode }: { mode: Mode }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [loading, setLoading] = useState(false)

  // Vars
  const darkImg = '/images/pages/auth-v2-mask-dark.png'
  const lightImg = '/images/pages/auth-v2-mask-light.png'
const [phoneExt, setPhoneExt] = useState('')
  // Hooks
  const router = useRouter()
  const { settings } = useSettings()
  const authBackground = useImageVariant(mode, lightImg, darkImg)
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<LoginFormType>({
    defaultValues: {
      phone: '',
      phoneExt: '',
      password: ''
    },
    resolver: zodResolver(loginValidationSchema)
  })
  const error = useSearchParams().get('error')

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const onLoginSubmit: SubmitHandler<LoginFormType> = async data => {
    setLoading(true)
    console.log('data', data)
    const response = await signIn('credentials', { ...data, redirect: false })
    if (response?.error) {
      toast.error('Phone or password is incorrect')
      setLoading(false)
    } else if (response?.ok) {
      router.replace('/')
      setLoading(false)
    }
  }

  return (
    <div className='flex bs-full justify-center'>
      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
      >
        <Image
          src='/images/main/background.png'
          alt='Background Image'
width={900}
height={300}
          objectFit='cover'
          className='z-0'
        />
      </div>
      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <div className='absolute block-start-5 sm:block-start-[33px] inline-start-6 sm:inline-start-[38px]'>
          <div className='flex justify-center items-center gap-3 mbe-6'>
            <Typography variant='h4' className='font-semibold tracking-[0.15px]'>
              <img src='/images/main/logo.svg' style={{ width: '70px' }} />
            </Typography>
          </div>
        </div>
        <div className='flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset]'>
          <div>
            <Typography variant='h4'>{`Welcome to ${themeConfig.templateName}!👋🏻`}</Typography>
            <Typography className='mbs-1'>Sign-in to your account</Typography>
          </div>
          <form autoComplete='off' onSubmit={handleSubmit(onLoginSubmit)} className='flex flex-col gap-5'>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Autocomplete
                  options={countries as any}
                  onChange={(_, data: any) => {
                    setPhoneExt(data?.countryCallingCode)
                    setValue('phoneExt', data?.countryCallingCode)
                  }}
                  getOptionLabel={(option: any) => `${option.countryCallingCode} - ${option.name}`}
                  filterOptions={(options, state) => {
                    // Custom filtering logic
                    const inputValue = state.inputValue.toLowerCase()
                    return options.filter(
                      option =>
                        option.name.toLowerCase().includes(inputValue) || option.countryCallingCode.includes(inputValue) // Match by countryCallingCode
                    )
                  }}
                  renderOption={(props, option: any) => (
                    <Box component='li' {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <img
                        src={option.flags.png}
                        alt={`${option.name} flag`}
                        style={{ width: 20, height: 15, borderRadius: '2px' }}
                      />
                      <Typography>{option.name}</Typography>
                    </Box>
                  )}
                  renderInput={params => <TextField {...params} label={'Phone Ext'} error={!!error} fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  autoFocus
                  fullWidth
                  label='Phone Number'
                  {...register('phone')}
                sx={{ width: '100%' }}
                  error={!!errors.phone}
                />
              </Grid>
            </Grid>
            <TextField
              size='small'
              {...register('password')}
              fullWidth
              label='Password'
              error={!!errors.password}
              type={isPasswordShown ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton edge='end' onClick={handleClickShowPassword} onMouseDown={e => e.preventDefault()}>
                      <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <Button disabled={loading} fullWidth variant='contained' type='submit' size='small'>
              {loading ? <CircularProgress style={{ width: '24px', height: '24px' }} color='inherit' /> : 'Log In'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginV2
