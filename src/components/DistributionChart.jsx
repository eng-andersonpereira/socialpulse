import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { distributionData } from '../data/mockData'

const CORES = ['#185FA5', '#444441', '#A32D2D']

function DistributionChart() {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eee',
      borderRadius: '10px',
      padding: '1.25rem',
    }}>
      <p style={{ fontWeight: '500', marginBottom: '4px' }}>Distribuição por rede</p>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '1rem' }}>Seguidores totais</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <ResponsiveContainer width={120} height={120}>
          <PieChart>
            <Pie data={distributionData} dataKey="value" innerRadius={35} outerRadius={55}>
              {distributionData.map((entry, index) => (
                <Cell key={index} fill={CORES[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: '#888' }}>
          {distributionData.map((item, index) => (
            <span key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: CORES[index] }}></span>
              {item.name} {item.value}%
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DistributionChart