'use client'

import { useRef, useState, MouseEvent } from 'react'
import { useRouter } from 'next/navigation'
import { styled } from '@mui/material/styles'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Popper from '@mui/material/Popper'
import Fade from '@mui/material/Fade'
import Paper from '@mui/material/Paper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import MenuList from '@mui/material/MenuList'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Modal from '@mui/material/Modal'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { signOut, useSession } from 'next-auth/react'
import { toast } from 'react-toastify'
import axiosInstance from '@/@core/utils/axiosInstance'
import { useSettings } from '@core/hooks/useSettings'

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
  const router = useRouter()
  const { settings } = useSettings()

  // Dropdown State
  const [open, setOpen] = useState(false)
  const [switchAccountOpen, setSwitchAccountOpen] = useState(false)

  // Password Modal State
  const [changePassOpen, setChangePassOpen] = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const anchorRef = useRef<HTMLDivElement>(null)

  // Mock account list (Replace with API)
  const accounts = [
    { name: 'Wasim Abdallah', email: 'wasim@og.dev', avatar: '/avatar1.png', isActive: true },
    { name: 'Wasim Abdallah_mogahwi', email: 'wasimabdallah@mogahwi.com', avatar: '/avatar2.png' },
    { name: 'Wasim Abdallah_mogahwi', email: 'wasimabdallah@mogahwi.com', avatar: '/avatar2.png' },
    { name: 'Wasim Abdallah_mogahwi', email: 'wasimabdallah@mogahwi.com', avatar: '/avatar2.png' }
  ]

  const handleDropdownOpen = () => setOpen(!open)
  const handleDropdownClose = (event?: MouseEvent<HTMLLIElement> | (MouseEvent | TouchEvent)) => {
    if (anchorRef.current && anchorRef.current.contains(event?.target as HTMLElement)) return
    setOpen(false)
  }

  const handleUserLogout = async () => {
    await signOut({ redirect: true, callbackUrl: '/login' })
  }

  const handleSwitchAccount = (acc: any) => {
    console.log('Switching to:', acc)
    toast.success(`Switched to ${acc.name}`)
    setSwitchAccountOpen(false)
    // Add actual API logic for switching accounts here
  }

  const handleOtpSend = async (event: any) => {
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (event) event.preventDefault()

    axiosInstance
      .put(`https://your-api-url/User/ChangePassword/${data?.user?.id}`, {
        oldPassword,
        newPassword
      })
      .then(res => {
        toast.success('Password changed successfully')
      })
      .catch(error => {
        toast.error(error?.message || 'Error changing password')
      })
      .finally(() => {
        setChangePassOpen(false)
        handleClear({})
      })
  }

  const handleClear = ({ isDropdownClose = false }: { isDropdownClose?: boolean }) => {
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setChangePassOpen(false)
    if (isDropdownClose) handleDropdownOpen()
  }

  return (
    <>
      {/* Avatar with Badge */}
      <Badge
        ref={anchorRef}
        overlap="circular"
        badgeContent={<BadgeContentSpan onClick={handleDropdownOpen} />}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        className="mis-2"
      >
        <Avatar
          alt="User"
          src={data?.user?.profileImageUrl}
          onClick={handleDropdownOpen}
          className="cursor-pointer bs-[38px] is-[38px]"
        />
      </Badge>

      {/* Dropdown Menu */}
      <Popper open={open} transition disablePortal placement="bottom-end" anchorEl={anchorRef.current} className="min-is-[240px] !mbs-4 z-[1]">
        {({ TransitionProps, placement }) => (
          <Fade {...TransitionProps} style={{ transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top' }}>
            <Paper className={settings.skin === 'bordered' ? 'border shadow-none' : 'shadow-lg'}>
              <ClickAwayListener onClickAway={e => handleDropdownClose(e as MouseEvent | TouchEvent)}>
                <MenuList>
                  <MenuItem onClick={() => router.push('/profile')} className="gap-3">
                    <i className="ri-user-3-line text-[22px]" />
                    <Typography color="text.primary">My Profile</Typography>
                  </MenuItem>
                  <MenuItem onClick={() => setSwitchAccountOpen(true)} className="gap-3">
                    <i className="ri-switch-line text-[22px]" />
                    <Typography color="text.primary">Switch Account</Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleUserLogout} className="gap-3">
                    <i className="ri-logout-box-r-line text-[22px]" />
                    <Typography color="text.primary">Log Out</Typography>
                  </MenuItem>
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Fade>
        )}
      </Popper>

      {/* Switch Account Modal */}
      <Modal open={switchAccountOpen} onClose={() => setSwitchAccountOpen(false)}>
        <Box className="absolute top-1/2 left-1/2 bg-white transform -translate-x-1/2 -translate-y-1/2 w-[400px] p-6 rounded-xl shadow-2xl">
          <Typography variant="h6" className="mb-4 text-center font-semibold">
            Switch Accounts
          </Typography>
          <Box className="flex flex-col gap-3">
            {accounts.map((acc, index) => (
              <Box
                key={index}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 cursor-pointer"
                onClick={() => handleSwitchAccount(acc)}
              >
                <Box className="flex items-center gap-3">
                  <Avatar src={acc.avatar} alt={acc.name} />
                  <Box>
                    <Typography className="font-medium">{acc.name}</Typography>
                    <Typography variant="caption">{acc.email}</Typography>
                  </Box>
                </Box>
                {acc.isActive ? (
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                ) : (
                  <ChevronRightIcon />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Modal>

      {/* Reset Password Modal */}
      <Modal open={changePassOpen} onClose={() => setChangePassOpen(false)}>
        <Box className="absolute top-1/2 left-1/2 bg-white transform -translate-x-1/2 -translate-y-1/2 w-96 px-8 py-6 rounded-xl shadow-2xl border border-gray-200">
          <Typography className="text-2xl mb-3 font-semibold text-gray-800" variant="h6" component="h2">
            Reset Password 🔒
          </Typography>
          <Typography className="mb-6 text-gray-600 text-sm leading-relaxed">
            Your new password must be different from previously used passwords
          </Typography>
          <form onSubmit={e => handleOtpSend(e)}>
            <TextField
              placeholder="Old Password"
              type="password"
              value={oldPassword}
              onChange={e => setOldPassword(e.target.value)}
              fullWidth
              className="mb-4"
            />
            <TextField
              placeholder="New Password"
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              fullWidth
              className="mb-4"
            />
            <TextField
              placeholder="Repeat New Password"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              fullWidth
              className="mb-6"
            />
            <Button type="submit" className="w-full mb-3" variant="contained" color="primary" disabled={!oldPassword || !newPassword || !confirmPassword}>
              Set new password
            </Button>
            <Button type="button" variant="outlined" className="w-full" color="error" onClick={() => handleClear({})}>
              Cancel
            </Button>
          </form>
        </Box>
      </Modal>
    </>
  )
}

export default UserDropdown
