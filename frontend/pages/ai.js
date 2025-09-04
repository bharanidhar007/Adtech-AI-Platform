import Nav from '../components/Nav'
import AiAssistant from '../components/AiAssistant'

export default function AiPage() {
  return (
    <div>
      <Nav />
      <main className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">AI Creative Assistant</h2>
        <AiAssistant />
      </main>
    </div>
  )
}
