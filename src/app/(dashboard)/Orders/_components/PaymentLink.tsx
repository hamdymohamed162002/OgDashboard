import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'
import { Button, Dialog, DialogActions, DialogContent } from '@mui/material'
import { toast } from 'react-toastify'
import AddressesForm from '../../addresses/_components/AddressesForm'
import useSWR, { KeyedMutator } from 'swr'
import CustomAutocomplete from '@/@core/components/CustomInputs/CustomAutocomplete'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

interface ProviderDialogeProps {
  open: boolean
  onClose: () => void
  orderId: string
  mutate: KeyedMutator<any>
  OrderData: any
}

export const PaymentLink = ({ open, onClose, orderId, mutate, OrderData }: ProviderDialogeProps) => {
  const schema = z.object({
    provider: z.object({
      id: z.number().min(1, 'Payment Method is required'),
      nameEn: z.string()
    }, { required_error: 'Payment Method is required' ,message: 'Payment Method is required'})
  })

  const { control, handleSubmit ,formState:{errors},watch} = useForm({
    resolver: zodResolver(schema),

  })
const [loading, setLoading] = useState(false)
  const { data: response, isLoading } = useSWR(apiConfigs.routes.paymentMethods.filter, fetcher.post)
const [GeneratedLink, setGeneratedLink] = useState()
  const submit = async (data: any) => {
    setLoading(true)
    try {
    const res =await fetcher.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/Order/${orderId}/GetPaymentUrl/${data.provider.id}`)

      toast.success('Payment Link Generated Successfully')
      setGeneratedLink(res?.data?.paymentUrl)

    } catch (error) {
      toast.error('Something went wrong')
    }
    finally{
      setLoading(false)
    }
  }
console.log(errors)
console.log(watch('provider'))
  return (
    <Dialog open={open} onClose={onClose} component={'form'} onSubmit={handleSubmit(submit)}>
      <DialogContent sx={{ width: 400 }}>
        <CustomAutocomplete
          control={control}
          label='Payment Method'
          name='provider'
          options={response?.data || []}
          loading={isLoading}
          notUniqe={true}
          getOptionLabel={(option: any) => option.nameEn}
          fullWidth

        />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          disabled={loading}
          variant='contained'
          type='submit'
          fullWidth
        >
          {loading ? 'Generating...' : 'Generate'}
        </Button>
      </DialogActions>
      {
        GeneratedLink && (
            <div style={{ padding: '20px' }}>
            <h3>Payment Link</h3>
            <a
              href={GeneratedLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
              display: 'inline-block',
              maxWidth: '100%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              verticalAlign: 'bottom'
              }}
              title={GeneratedLink}
            >
              {GeneratedLink}
            </a>
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              <Button
              size="small"
              variant="outlined"
              onClick={() => {
                navigator.clipboard.writeText(GeneratedLink)
                toast.success('Link copied to clipboard')
              }}
              >
              Copy Link
              </Button>
              <Button
              size="small"
              variant="outlined"
              color="success"
              onClick={() => {
                const message = encodeURIComponent(`لاتمام عملية الدفع يرجى الضغط على الرابط التالي \n ${GeneratedLink}`)
                window.open(`https://wa.me/${OrderData?.customer?.phoneExt}${OrderData?.customer?.phone}?text=${message}`, '_blank')

              }}
              >
              Send via WhatsApp
              </Button>
            </div>
            </div>
        )
      }
    </Dialog>
  )
}
