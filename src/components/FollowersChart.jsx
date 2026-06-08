import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { followersData } from '../data/mockData'

function FollowersChart({ filtro }) {
  const dados = followersData[filtro]

  return (
    <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '10px', padding: '1.25rem' }}>
      <p style={{ fontWeight: '500', marginBottom: '4px', fontSize: '14px' }}>Seguidores por período</p>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '1rem' }}>Total por período</p>

      <ResponsiveContainer key={filtro} width="99%" height={200}>
        <LineChart data={dados}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="semana" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Instagram" stroke="#185FA5" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="TikTok" stroke="#444441" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="YouTube" stroke="#A32D2D" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FollowersChart