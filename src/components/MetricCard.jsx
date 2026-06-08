function MetricCard({ icon, label, value, delta }) {
  return (
    <div style={{
      background: '#f4f4f4',
      borderRadius: '10px',
      padding: '1rem',
    }}>
      <p style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>
        {icon} {label}
      </p>
      <p style={{ fontSize: '22px', fontWeight: '500', marginBottom: '4px' }}>
        {value}
      </p>
      <p style={{ fontSize: '12px', color: '#3B6D11' }}>
        ↑ {delta} vs período anterior
      </p>
    </div>
  );
}

export default MetricCard;