function Header({ filtroAtivo, onFiltroChange }) {
  const filtros = ['7d', '30d', '90d']

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1.5rem',
      flexWrap: 'wrap',
      gap: '12px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: '#185FA5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
        }}>
          📊
        </div>
        <div>
          <p style={{ fontWeight: '500', fontSize: '18px', margin: 0 }}>SocialPulse</p>
          <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>Último update: hoje às 09:00</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '6px' }}>
        {filtros.map(f => (
          <button
            key={f}
            onClick={() => onFiltroChange(f)}
            style={{
              fontSize: '12px',
              padding: '6px 14px',
              borderRadius: '8px',
              border: '1px solid',
              borderColor: filtroAtivo === f ? '#185FA5' : '#ddd',
              background: filtroAtivo === f ? '#185FA5' : 'transparent',
              color: filtroAtivo === f ? '#fff' : '#888',
              cursor: 'pointer',
            }}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Header