import { useState } from 'react'
import axios from 'axios'

export default function AiAssistant() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setLoading(true)
    try {
      const res = await axios.post((process.env.NEXT_PUBLIC_API_BASE_URL || '') + '/api/ai/text/', { prompt })
      setResult(res.data)
    } catch (e) {
      setResult({ error: e.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <textarea className="w-full p-2 rounded border" rows="4" value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Write a short product-focused ad creative..."></textarea>
      <div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={submit} disabled={loading}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>
      {result && (
        <div className="p-4 bg-white shadow rounded">
          <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
