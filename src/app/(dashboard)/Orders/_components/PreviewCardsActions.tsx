import { apiConfigs } from '@/configs/apiConfigs'
import { Dialog, DialogActions, DialogContent, Tooltip, Typography } from '@mui/material'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { set, useFormContext } from 'react-hook-form'
import { toast } from 'react-toastify'
import { KeyedMutator } from 'swr'
import { ProviderDialoge } from './ProviderDialoge'
import { EvaluateDialoge } from './EvaluateDialoge'
import { fetcher } from '@/@core/utils/clientHelpers'
import InvoiceDesign from './InvoiceDesgin'
import { useReactToPrint } from 'react-to-print'
import { PaymentLink } from './PaymentLink'

const PreviewCardsActions = ({
  status,
  mutate,
  serviceId,
  OrderData
}: {
  status: number
  mutate: KeyedMutator<any>
  serviceId: any
  OrderData: any
}) => {
  const router = useRouter()
  const { id } = useParams()
  const invoiceRef = useRef<HTMLDivElement | null>(null)
  const reactToPrintFn = useReactToPrint({
    contentRef: invoiceRef
  })

  const {
    handleSubmit,
    formState: { isDirty }
  } = useFormContext()
  const [CompleteOrder, setCompleteOrder] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isProviderDialogeOpen, setIsProviderDialogeOpen] = useState(false)
  const [isPaymentLinkOpen, setIsPaymentLinkOpen] = useState(false)

  const [isEvaluateDialogeOpen, setIsEvaluateDialogeOpen] = useState(false)
  const handelChangeStatus = async (statusId: number) => {
    setLoading(true)
    try {
      await fetcher.put(apiConfigs.routes.assignments.updateStatus(id as string), {
        status: statusId,
        message: ''
      })
      toast.success('Status Updated Successfully')
      mutate()
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error('Cannot Complete Order Without Codes')
      } else {
        toast.error(error?.message || 'Error Updating Status')
      }
    } finally {
      setLoading(false)
    }
  }

  const submit = async (data: any) => {
    const visitDate = data?.visitDate
    const date = new Date(visitDate) // Convert to Date object
    date.setUTCDate(date.getUTCDate() + 1) // Add one day
    console.log(visitDate, date)
    const adjustedTimestamp = date.toISOString().split('T')[0] + 'T00:00:00.000Z' // Format with incremented day and set to 00:00
    const StartTime = new Date(data?.startTime)
    const EndTime = new Date(data?.endTime)

    // Extract and format the time as HH:mm
    const formattedStartTime = StartTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

    const formattedEndTime = EndTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

    // Adjust to the beginning of the day
    if (StartTime > EndTime) {
      toast.error('Start Time should be Before the  End Time')
      return
    }

    try {
      const PostData = { ...data }
      delete PostData.startTime
      delete PostData.endTime
      await fetcher.put(apiConfigs.routes.assignments.put(id as string), {
        ...PostData,
        providerId: data?.provider?.id,
        visitDate: visitDate,
        visitTime: `${formattedStartTime} - ${formattedEndTime}`
      })
      toast.success('Assignment Updated Successfully')
      mutate()
    } catch (error: any) {
      toast.error('Error Updating Assignment')
    }
  }
  const [checkingLoading, setCheckingLoading] = useState(false)
  const Onsubmit = async () => {
    setCheckingLoading(true)
    try {
      const res =await fetcher.get(`${process.env.NEXT_PUBLIC_BACKEND_BASEURL}/Order/${id}/CheckPaymentStatus`)

      toast.success('Payment Status Checked Successfully')

     mutate()
    } catch (error) {
      toast.error('Something went wrong')
    }
    finally{
      setCheckingLoading(false)
    }
  }
  return (
    <>
      <Card>
        <CardContent>
          <ProviderDialoge
            open={isProviderDialogeOpen}
            onClose={() => setIsProviderDialogeOpen(false)}
            orderId={id as string}
            mutate={mutate}
          />
            <PaymentLink
            open={isPaymentLinkOpen}
            onClose={() => setIsPaymentLinkOpen(false)}
            orderId={id as string}
            mutate={mutate}
            OrderData={OrderData}
          />
          <EvaluateDialoge
            open={isEvaluateDialogeOpen}
            onClose={() => setIsEvaluateDialogeOpen(false)}
            orderId={id as string}
            mutate={mutate}
            serviceId={serviceId as string}
          />

            {[1, 2, 7].includes(status) && (
            <Tooltip title='  Generate Payment Link'>
              <Button
                onClick={() => setIsPaymentLinkOpen(true)}
                fullWidth
                sx={{ mb: 3.5 }}
                color={'success'}
                variant='contained'
              >
                Generate Payment Link
              </Button>
            </Tooltip>
          )}

            {[1, 2, 7].includes(status) && (
            <Tooltip title=' Check Payment Status'>
              <Button
                onClick={() => Onsubmit()}
                fullWidth
                sx={{ mb: 3.5 }}
                color={'success'}
                variant='contained'
              >
                Check Payment Status
              </Button>
            </Tooltip>
          )}
          {[3, 4, 5, 6].includes(status) && (
            <Button
              color={'warning'}
              variant='contained'
              fullWidth
              sx={{ mb: 3.5 }}
              onClick={handleSubmit(submit)}
              disabled={!isDirty}
            >
              Update
            </Button>
          )}
          {status === 6 && (
            <Button
              onClick={() => setIsEvaluateDialogeOpen(true)}
              variant='contained'
              fullWidth
              sx={{ mb: 3.5 }}
              color='secondary'
            >
              Evaluate
            </Button>
          )}
          {status === 3 && (
            <Tooltip title='Complete Order'>
              <Button
                onClick={() => setIsProviderDialogeOpen(true)}
                fullWidth
                sx={{ mb: 3.5 }}
                color={'success'}
                variant='contained'
              >
                Assign to Tech
              </Button>
            </Tooltip>
          )}
          {status === 7 && (
            <Button
              fullWidth
              sx={{ mb: 3.5 }}
              color={'info'}
              variant='contained'
              onClick={() => setIsEvaluateDialogeOpen(true)}
            >
              Re-evaluate
            </Button>
          )}
          {status === 4 && (
            <Button fullWidth sx={{ mb: 3.5 }} color='info' variant='contained' onClick={() => handelChangeStatus(5)}>
              On Going
            </Button>
          )}
          {[4, 5].includes(status) && (
            <Button fullWidth sx={{ mb: 3.5 }} color='info' variant='contained' onClick={() => handelChangeStatus(6)}>
              In Process
            </Button>
          )}
          {[4, 5, 6, 7].includes(status) && (
            <Button fullWidth sx={{ mb: 3.5 }} color='info' variant='contained' onClick={() => setCompleteOrder(true)}>
              Complete
            </Button>
          )}
          {[1, 2, 3].includes(status) && (
            <Tooltip title='Cancel Order'>
              <Button
                fullWidth
                sx={{ mb: 3.5 }}
                color='error'
                variant='contained'
                onClick={() => handelChangeStatus(30)}
              >
                Reject
              </Button>
            </Tooltip>
          )}
          <Button
            variant='contained'
            fullWidth
            color='primary'
            onClick={() => {
              reactToPrintFn()
            }}
            sx={{ mb: 3.5 }}
          >
            Print
          </Button>
          <Button fullWidth sx={{ mb: 3.5 }} color='primary' variant='outlined' onClick={() => router.back()}>
            Back to list
          </Button>
        </CardContent>
      </Card>
      <Dialog
        open={CompleteOrder}
        maxWidth={'md'}
        onClose={() => {
          setCompleteOrder(false)
        }}
        component={'form'}
        onSubmit={() => {
          handelChangeStatus(8)
        }}
      >
        <DialogContent>
          <div className='flex justify-center'>
            <Typography variant='h4'> Are you Sure to Complete Order</Typography>
          </div>
        </DialogContent>
        <DialogActions>
          <Button disabled={loading} variant='contained' type='submit'>
            {loading ? 'Loading...' : 'Complete'}
          </Button>
          <Button
            type='button'
            onClick={() => {
              setCompleteOrder(false)
            }}
          >
            Cancel
          </Button>
        </DialogActions>

      </Dialog>
      <div>
          <div id='PrintContainerr' ref={invoiceRef}>
            <style>
              {`
            @media print {
              #PrintContainerr {
                visibility: visible !important;
                display:block;
              }
              body {
                visibility: hidden;
              }
            }
          `}
            </style>

            {OrderData && <InvoiceDesign invoiceData={OrderData} />}
          </div>
        </div>
    </>
  )
}

export default PreviewCardsActions
