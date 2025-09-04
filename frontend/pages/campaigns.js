import Nav from '../components/Nav'
import CampaignList from '../components/CampaignList'

export default function Campaigns() {
  return (
    <div>
      <Nav />
      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Campaigns</h2>
        <CampaignList />
      </main>
    </div>
  )
}
