import Link from 'next/link'
import Nav from '../components/Nav'

export default function Home() {
  return (
    <div>
      <Nav />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">AdTech AI Platform — Dashboard (Frontend)</h1>
        <p className="mb-4">Welcome to the starter frontend. Use the navigation to explore campaign listing and AI assistant pages.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/campaigns"><a className="p-4 bg-white shadow rounded">Campaigns →</a></Link>
          <Link href="/ai"><a className="p-4 bg-white shadow rounded">AI Assistant →</a></Link>
        </div>
      </main>
    </div>
  )
}
