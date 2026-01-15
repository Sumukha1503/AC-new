import { useEffect, useRef, useState } from 'react'

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws'

export const useWebSocket = (roomId: number) => {
    const [messages, setMessages] = useState<any[]>([])
    const [isConnected, setIsConnected] = useState(false)
    const ws = useRef<WebSocket | null>(null)

    useEffect(() => {
        const token = localStorage.getItem('accessToken')
        const wsUrl = `${WS_URL}/chat/${roomId}/?token=${token}`

        ws.current = new WebSocket(wsUrl)

        ws.current.onopen = () => {
            setIsConnected(true)
            console.log('WebSocket connected')
        }

        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data)
            setMessages((prev) => [...prev, data])
        }

        ws.current.onclose = () => {
            setIsConnected(false)
            console.log('WebSocket disconnected')
        }

        ws.current.onerror = (error) => {
            console.error('WebSocket error:', error)
        }

        return () => {
            ws.current?.close()
        }
    }, [roomId])

    const sendMessage = (message: string, userId: number) => {
        if (ws.current && isConnected) {
            ws.current.send(
                JSON.stringify({
                    message,
                    user_id: userId,
                })
            )
        }
    }

    return { messages, isConnected, sendMessage }
}
