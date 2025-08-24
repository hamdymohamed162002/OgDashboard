'use client'

// React Imports
import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'

// Next Imports
import { useRouter } from 'next/navigation'

// MUI Imports
import { styled } from '@mui/material/styles'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Popper from '@mui/material/Popper'
import Fade from '@mui/material/Fade'
import Paper from '@mui/material/Paper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import MenuList from '@mui/material/MenuList'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'
import { signOut, useSession } from 'next-auth/react'
import { Modal, Box, TextField } from '@mui/material'
import axiosInstance from '@/@core/utils/axiosInstance'
import { toast } from 'react-toastify'

// Styled component for badge content
const BadgeContentSpan = styled('span')({
  width: 8,
  height: 8,
  borderRadius: '50%',
  cursor: 'pointer',
  backgroundColor: 'var(--mui-palette-success-main)',
  boxShadow: '0 0 0 2px var(--mui-palette-background-paper)'
})

const UserDropdown = () => {
  const { data } = useSession() as any
  // States
  const [open, setOpen] = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [changePassOpen, setChangePassOpen] = useState(false)

  // Refs
  const anchorRef = useRef<HTMLDivElement>(null)

  // Hooks
  const router = useRouter()

  const { settings } = useSettings()

  const handleDropdownOpen = () => {
    !open ? setOpen(true) : setOpen(false)
  }

  const handleDropdownClose = (event?: MouseEvent<HTMLLIElement> | (MouseEvent | TouchEvent), url?: string) => {
    if (url) {
      router.push(url)
    }

    if (anchorRef.current && anchorRef.current.contains(event?.target as HTMLElement)) {
      return
    }

    setOpen(false)
  }

  const handleUserLogout = async () => {
    // Redirect to login page
    await signOut({ redirect: true, callbackUrl: '/login' })
  }

  const handleChangePassword = async (e: any) => {



  }

  const handleOtpSend = async (event: any) => {
    if(newPassword!==confirmPassword){
      toast.error('Passwords do not match')
      return
    }
    if (event) {
      event.preventDefault()
    }
    console.log(data)
    // Old server: http://141.98.153.90:8091
    axiosInstance.put(`https://gkrsnbng-55219.euw.devtunnels.ms/User/ChangePassword/${data?.user?.id}`,{
      oldPassword: oldPassword,
      newPassword: newPassword,

    }).then((res=>{
      console.log(res)
      toast.success('Password changed successfully')
 
    }))
    .catch((error)=>{

      toast.error(error?.message||'Error changing password')
    }).finally(()=>{
      setChangePassOpen(false)
handleClear({})
    })
    // if (!data) {
    //   toast.error('Please login')
    //   return
    // }
    // try {
    //   const res = await fetcher.post(apiConfigs.routes.users.sendOtp, {
    //     phone: data.user.phone,
    //     phoneExtension: data.user.phoneExtension,
    //     password: oldPassword
    //   })
    //   if (res.succeeded) {
    //     setShowVerification(true)
    //     toast.success('OTP sent successfully')
    //   } else {
    //     toast.error('OTP sending error')
    //   }
    // } catch (error) {
    //   toast.error('OTP sending error')
    // }
  }

  const handleClear = ({ isDropdownClose = false }: { isDropdownClose?: boolean }) => {
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setChangePassOpen(false)
    if (isDropdownClose) {
      handleDropdownOpen()
    }
  }
  return (
    <>
      <Badge
        ref={anchorRef}
        overlap='circular'
        badgeContent={<BadgeContentSpan onClick={handleDropdownOpen} />}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        className='mis-2'
      >
        <Avatar
          ref={anchorRef}
          alt='John Doe'
          src={data?.user?.profileImageUrl}
          onClick={handleDropdownOpen}
          className='cursor-pointer bs-[38px] is-[38px]'
        />
      </Badge>
      <Popper
        open={open}
        transition
        disablePortal
        placement='bottom-end'
        anchorEl={anchorRef.current}
        className='min-is-[240px] !mbs-4 z-[1]'
      >
        {({ TransitionProps, placement }) => (
          <Fade
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top'
            }}
          >
            <Paper className={settings.skin === 'bordered' ? 'border shadow-none' : 'shadow-lg'}>
              <ClickAwayListener onClickAway={e => handleDropdownClose(e as MouseEvent | TouchEvent)}>
                <MenuList>
                  <div className='flex items-center plb-2 pli-4 gap-2' tabIndex={-1}>
                    <Avatar alt='Profile Picture' src={data?.user?.profileImageUrl} />
                    <div className='flex items-start flex-col'>
                      <Typography className='font-medium' color='text.primary'>
                        {data?.user?.FirstName} {data?.user?.LastName}
                      </Typography>
                      <Typography variant='caption'>{data?.user?.Email}</Typography>
                    </div>
                  </div>
                  <Divider className='mlb-1' />
                  <Button onClick={() => setChangePassOpen(true)} fullWidth className='p-0 justify-start rounded-none'>
                    <MenuItem className='gap-3 hover:bg-transparent' onClick={e => e.preventDefault()}>
                      <i className='ri-lock-2-line text-[22px]' />
                      <Typography color='text.primary'>Change Password</Typography>
                    </MenuItem>
                  </Button>
                  <Divider className='mlb-1' />
                  {/* <MenuItem className='gap-3' onClick={e => e.preventDefault()}>
                    <i className='ri-user-3-line text-[22px]' />
                    <Typography color='text.primary'>My Profile</Typography>
                  </MenuItem> */}
                  <div className='flex items-center plb-2 pli-4'>
                    <Button
                      fullWidth
                      variant='contained'
                      color='error'
                      size='small'
                      endIcon={<i className='ri-logout-box-r-line' />}
                      onClick={handleUserLogout}
                      sx={{ '& .MuiButton-endIcon': { marginInlineStart: 1.5 } }}
                    >
                      Logout
                    </Button>
                  </div>
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Fade>
        )}
      </Popper>
      <Modal
        open={changePassOpen}
        onClose={() => setChangePassOpen(false)}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box
          className='absolute top-1/2 left-1/2 bg-white transform -translate-x-1/2 -translate-y-1/2 w-96
                      px-8 py-6 rounded-xl shadow-2xl border border-gray-200'
        >
          <Box>
            <Typography className='text-2xl mb-3 font-semibold text-gray-800' id='modal-modal-title' variant='h6' component='h2'>
              Reset Password 🔒
            </Typography>
            <Typography className='mb-6 text-gray-600 text-sm leading-relaxed'>
              Your new password must be different from previously used passwords
            </Typography>
            <form onSubmit={e=>handleOtpSend(e)}>
              <TextField
                placeholder='Old Password'
                type='password'
                value={oldPassword}
                onChange={e => setOldPassword(e.target.value)}
                fullWidth
                className='mb-4'
                variant='outlined'
              />
              <TextField
                placeholder='New Password'
                type='password'
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                fullWidth
                className='mb-4'
                variant='outlined'
              />
              <TextField
                placeholder='Repeat New Password'
                type='password'
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                fullWidth
                className='mb-6'
                variant='outlined'
              />
              <Button
                type='submit'
                className='w-full mb-3'
                variant='contained'
                color='primary'
                disabled={!oldPassword || !newPassword || !confirmPassword}
              >
                Set new password
              </Button>
              <Button
                type='button'
                variant='outlined'
                className='w-full'
                color='error'
                onClick={() => handleClear({})}
              >
                Cancel
              </Button>
            </form>
          </Box>
        </Box>
      </Modal>
    </>
  )
}

export default UserDropdown
