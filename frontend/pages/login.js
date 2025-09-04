import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/router'
import Nav from '../components/Nav'

export default function Login() {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState(null)
  const router = useRouter()

  const submit = async () => {
    try {
      const res = await axios.post((process.env.NEXT_PUBLIC_API_BASE_URL || '') + '/api/auth/token/', {
        username, password
      })
      const access = res.data.access
      localStorage.setItem('access_token', access)
      // set default header for axios
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + access
      router.push('/campaigns')
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div>
      <Nav />
      <main className="max-w-md mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Login</h2>
        <div className="space-y-3">
          <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full p-2 border rounded" />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded" />
          <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
          {error && <div className="text-red-600">{error}</div>}
        </div>
      </main>
    </div>
  )
}
