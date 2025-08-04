import * as signalR from '@microsoft/signalr'
import { useEffect, useRef, useState } from 'react'

const useSignalR = <T extends Record<string, (...args: any[]) => void>>(
  url: string,
  userToken: string,
  eventHandlers: T
) => {
  const [connection, setConnection] = useState<signalR.HubConnection | null>(null)
  const reconnectAttempts = useRef(0)

  useEffect(() => {
    if (!userToken.length) return

    const connectToHub = async () => {
      try {
        const hubConnection = new signalR.HubConnectionBuilder()
          .withUrl(url, {
            accessTokenFactory: () =>
             userToken,
             transport: signalR.HttpTransportType.WebSockets | signalR.HttpTransportType.LongPolling,
             
          })  .configureLogging(signalR.LogLevel.Information)
 
          .withAutomaticReconnect() // Optionally, you can configure automatic reconnection
          .build()

        // Register event handlers
        Object.keys(eventHandlers).forEach((eventName) => {
          hubConnection.on(eventName, eventHandlers[eventName])
        })

        await hubConnection.start()



        console.log('SignalR Connected.')
        setConnection(hubConnection)
        reconnectAttempts.current = 0
      } catch (err) {
        console.log('Error while starting connection:', err)
        reconnectAttempts.current++
        const retryIn = Math.min(10000, 5000 * reconnectAttempts.current)
        setTimeout(connectToHub, retryIn) // Exponential backoff
      }
    }

    connectToHub()

    return () => {
      if (connection) {
        connection.stop()
        console.log('SignalR Disconnected.')
      }
    }
  }, [url, userToken])

  return connection
}

export default useSignalR



