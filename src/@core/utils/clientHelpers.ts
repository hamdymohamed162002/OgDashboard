
export const fetcher = {
  get: async (url: string) => {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'account-id': '2',
        'api-key': process.env.NEXT_API_KEY || ''
      }
    })

    const resData = await res.json()

    if(res.status==200 && !resData?.Succeeded)
    {
      throw new Error(resData.message)

    }
    if (!res.ok) throw new Error((await res.json()).message)
    return resData
  },
  post: async (url: string, data: any = {}) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'account-id': '2',
        'api-key': process.env.NEXT_API_KEY || ''
      },
      body: JSON.stringify(data)
    })

    const resData = await res.json()
console.log(resData)
    if(res.status==200 && !resData?.Succeeded)
    {

      throw new Error(resData.message)

    }

    if (!res.ok) throw new Error((await res.json()).message)

    return  resData
  },
  put: async (url: string, data: any = {}) => {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'account-id': '2',
        'api-key': process.env.NEXT_API_KEY || ''
      },
      body: JSON.stringify(data)
    })
    const resData = await res.json()
    if(res.status==200 && !resData?.Succeeded)
    {
      throw new Error(resData.message)

    }

    if (!res.ok) throw new Error((await res.json()).message)
    return resData
  },
    patch: async (url: string, data: any = {}) => {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'account-id': '2',
        'api-key': process.env.NEXT_API_KEY || ''
      },
      body: JSON.stringify(data)
    })
    const resData = await res.json()
    if(res.status==200 && !resData?.Succeeded)
    {
      throw new Error(resData.message)

    }

    if (!res.ok) throw new Error((await res.json()).message)
    return resData
  },
  delete: async (url: string) => {
    const res = await fetch(url, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'account-id': '2',
        'api-key': process.env.NEXT_API_KEY || ''
      }
    })
    const resData = await res.json()
    if(res.status==200 && !resData?.Succeeded)
    {
      throw new Error(resData.message)

    }

    if (!res.ok) throw new Error((await res.json()).message)
    return resData
  }
}
