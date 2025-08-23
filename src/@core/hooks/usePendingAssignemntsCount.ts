import useSWR from 'swr'
import { fetcher } from '@/@core/utils/clientHelpers'
import { apiConfigs } from '@/configs/apiConfigs'

export const usePendingAssignemtsCount = () => {
  const { data, error } = useSWR(['pendingAssignemtsCount', apiConfigs.routes.assignments.filter], ([_, url]) =>
    fetcher.post(url, {
      data: {
        searchText: '',
        status: [3]
      },
      pageIndex: 0,
      pageSize: 999999
    })
  )

  return {
    count: data?.fullCount,
    isLoading: !error && !data,
    isError: error
  }
}
