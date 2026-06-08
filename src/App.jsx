import MetricCard from './components/MetricCard'
import FollowersChart from './components/FollowersChart'
import EngagementChart from './components/EngagementChart'
import DistributionChart from './components/DistributionChart'
import EngagementRate from './components/EngagementRate'
import TopPosts from './components/TopPosts'
import { metrics } from './data/mockData'

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '1100px', margin: '0 auto' }}>
      <h1>SocialPulse</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginTop: '1rem', marginBottom: '1.5rem' }}>
        <MetricCard icon="👥" label="Seguidores" value={metrics.followers} delta="4.8%" />
        <MetricCard icon="👁" label="Alcance" value={metrics.reach} delta="12.1%" />
        <MetricCard icon="📸" label="Posts" value={metrics.posts} delta="23%" />
        <MetricCard icon="❤️" label="Engajamento" value={metrics.engagement} delta="0.9%" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.5rem' }}>
        <FollowersChart />
        <EngagementChart />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.5rem' }}>
        <DistributionChart />
        <EngagementRate />
      </div>

      <TopPosts />
    </div>
  )
}

export default App