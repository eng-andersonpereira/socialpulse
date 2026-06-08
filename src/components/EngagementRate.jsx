import { engagementRates } from '../data/mockData'

function EngagementRate() {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eee',
      borderRadius: '10px',
      padding: '1.25rem',
    }}>
      <p style={{ fontWeight: '500', marginBottom: '4px' }}>Taxa de engajamento</p>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '1.25rem' }}>Por plataforma (últimos 30d)</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {engagementRates.map((item) => (
          <div key={item.rede}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span style={{ color: '#888' }}>{item.rede}</span>
              <span style={{ fontWeight: '500' }}>{item.taxa}%</span>
            </div>
            <div style={{ height: '6px', background: '#f0f0f0', borderRadius: '4px' }}>
              <div style={{
                height: '100%',
                width: `${item.taxa * 10}%`,
                background: item.cor,
                borderRadius: '4px',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EngagementRate