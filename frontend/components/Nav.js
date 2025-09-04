import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="font-bold">AdTech AI</div>
        <div className="space-x-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/campaigns"><a>Campaigns</a></Link>
          <Link href="/ai"><a>AI</a></Link>
        </div>
          <Link href="/login"><a>Login</a></Link>
        </div>
      </div>
    </nav>
  )
}
