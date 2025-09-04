import { useEffect, useState, useRef } from 'react'
import axios from 'axios'

export default function CampaignList() {
  const [campaigns, setCampaigns] = useState([])
  const wsRef = useRef(null)

  useEffect(() => {
    // fetch initial list
    axios.get((process.env.NEXT_PUBLIC_API_BASE_URL || '') + '/api/campaigns/', { headers: { Authorization: 'Bearer ' + localStorage.getItem('access_token') } })
      .then(res => setCampaigns(res.data))
      .catch(err => console.error(err))

    // connect to websocket for realtime (placeholder)
    try {
      const wsUrl = (process.env.NEXT_PUBLIC_WS_URL) || 'ws://localhost:8000/ws/updates/'
      wsRef.current = new WebSocket(wsUrl)
      wsRef.current.onopen = () => console.log('WS open')
      wsRef.current.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data)
          // example message: { type: 'campaign_update', payload: { ... } }
          if (msg.type === 'campaign_update') {
            setCampaigns(prev => {
              const idx = prev.findIndex(c => c.id === msg.payload.id)
              if (idx >= 0) {
                const copy = [...prev]
                copy[idx] = msg.payload
                return copy
              }
              return [msg.payload, ...prev]
            })
          }
        } catch (e) { console.error(e) }
      }
      wsRef.current.onclose = () => console.log('WS closed')
    } catch (e) {
      console.warn('WebSocket not available', e)
    }

    return () => {
      if (wsRef.current) wsRef.current.close()
    }
  }, [])

  return (
    <div>
      <div className="space-y-4">
        {campaigns.length === 0 && <div className="p-4 bg-white shadow rounded">No campaigns yet.</div>}
        {campaigns.map(c => (
          <div key={c.id} className="p-4 bg-white shadow rounded">
            <div className="font-semibold">{c.name}</div>
            <div className="text-sm text-gray-600">Platform: {c.platform} | Budget: {c.budget}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
