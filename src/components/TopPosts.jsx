import { topPosts } from '../data/mockData'

const corRede = {
  Instagram: { bg: '#FAECE7', color: '#993C1D' },
  TikTok: { bg: '#F1EFE8', color: '#444441' },
  YouTube: { bg: '#FCEBEB', color: '#A32D2D' },
}

function TopPosts() {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eee',
      borderRadius: '10px',
      padding: '1.25rem',
    }}>
      <p style={{ fontWeight: '500', marginBottom: '1rem' }}>⭐ Posts em destaque</p>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '8px', fontSize: '11px', color: '#888', paddingBottom: '8px', borderBottom: '1px solid #f0f0f0' }}>
        <span>Conteúdo</span>
        <span>Rede</span>
        <span style={{ textAlign: 'right' }}>Curtidas</span>
        <span style={{ textAlign: 'right' }}>Alcance</span>
      </div>

      {topPosts.map((post, index) => (
        <div key={index} style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '8px',
          fontSize: '13px',
          padding: '10px 0',
          borderBottom: '1px solid #f9f9f9',
          alignItems: 'center',
        }}>
          <span style={{ fontWeight: '500', color: '#222' }}>{post.nome}</span>
          <span>
            <span style={{
              fontSize: '11px',
              padding: '3px 8px',
              borderRadius: '4px',
              background: corRede[post.rede].bg,
              color: corRede[post.rede].color,
            }}>
              {post.rede}
            </span>
          </span>
          <span style={{ textAlign: 'right', fontWeight: '500' }}>{post.curtidas}</span>
          <span style={{ textAlign: 'right', color: '#888' }}>{post.alcance}</span>
        </div>
      ))}
    </div>
  )
}

export default TopPosts