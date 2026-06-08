import { useState } from 'react'
import Header from './components/Header'
import MetricCard from './components/MetricCard'
import FollowersChart from './components/FollowersChart'
import EngagementChart from './components/EngagementChart'
import DistributionChart from './components/DistributionChart'
import EngagementRate from './components/EngagementRate'
import TopPosts from './components/TopPosts'
import { metricasPorFiltro } from './data/mockData'

function App() {
  const [filtro, setFiltro] = useState('30d')
  const metricas = metricasPorFiltro[filtro]

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '1100px', margin: '0 auto' }}>

      <Header filtroAtivo={filtro} onFiltroChange={setFiltro} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '1.5rem' }}>
        <MetricCard icon="👥" label="Seguidores" value={metricas.followers} delta={metricas.fDelta} />
        <MetricCard icon="👁" label="Alcance" value={metricas.reach} delta={metricas.rDelta} />
        <MetricCard icon="📸" label="Posts" value={metricas.posts} delta={metricas.pDelta} />
        <MetricCard icon="❤️" label="Engajamento" value={metricas.engagement} delta={metricas.eDelta} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.5rem' }}>
        <FollowersChart filtro={filtro} />
        <EngagementChart filtro={filtro} />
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