import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'
import { engagementData } from '../data/mockData'

function EngagementChart() {
  const maxValor = Math.max(...engagementData.map(d => d.valor))

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eee',
      borderRadius: '10px',
      padding: '1.25rem',
    }}>
      <p style={{ fontWeight: '500', marginBottom: '4px' }}>Engajamento por dia</p>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '1rem' }}>Curtidas + comentários + compartilhamentos</p>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={engagementData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="dia" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={v => v >= 1000 ? `${v/1000}K` : v} />
          <Tooltip />
          <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
            {engagementData.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.valor === maxValor ? '#185FA5' : 'rgba(24,95,165,0.25)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default EngagementChart