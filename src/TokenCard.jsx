const SIGNAL_CONFIG = {
  hot:      { label: '🔥 HOT',    bg: '#fef2f2', color: '#dc2626', border: '#fca5a5' },
  new:      { label: '🟢 NEW',    bg: '#dcfce7', color: '#166534', border: '#86efac' },
  active:   { label: 'ACTIVE',    bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
  migrated: { label: '⭐ MIGRATED', bg: '#fef9c3', color: '#854d0e', border: '#fcd34d' },
}

export function TokenCard({ token }) {
  const signal = SIGNAL_CONFIG[token.signal] || SIGNAL_CONFIG.active
  const bagsUrl = `https://bags.fm/token/${token.tokenMint}`
  const isHot = token.signal === 'hot'

  return (
    <div style={{
      background: isHot ? '#fff7f7' : '#fff',
      border: `1px solid ${isHot ? '#fca5a5' : '#e5e7eb'}`,
      borderRadius: '12px',
      padding: '16px',
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-start',
      transition: 'box-shadow 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      {/* Ảnh token */}
      <img
        src={token.image || 'https://placehold.co/48x48/e5e7eb/9ca3af?text=?'}
        alt={token.name}
        style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
        onError={e => { e.target.src = 'https://placehold.co/48x48/e5e7eb/9ca3af?text=?' }}
      />

      {/* Thông tin chính */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{token.name}</span>
          <span style={{ fontSize: 12, color: '#6b7280' }}>${token.symbol}</span>

          {/* Badge tín hiệu */}
          <span style={{
            fontSize: 11, fontWeight: 700, padding: '2px 8px',
            borderRadius: 99,
            background: signal.bg,
            color: signal.color,
            border: `1px solid ${signal.border}`,
            marginLeft: 'auto', flexShrink: 0
          }}>
            {signal.label}
          </span>
        </div>

        {/* Fees nếu là Hot token */}
        {isHot && (
          <div style={{
            fontSize: 12, color: '#dc2626', fontWeight: 600,
            marginBottom: 4
          }}>
            💰 {token.feesSOL} SOL fees tích lũy
          </div>
        )}

        {/* Fees nhỏ cho các token khác có fees > 0 */}
        {!isHot && token.fees > 0 && (
          <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 4 }}>
            {token.feesSOL} SOL fees
          </div>
        )}

        {/* Mô tả */}
        <p style={{
          fontSize: 13, color: '#6b7280', margin: '0 0 10px',
          overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
        }}>
          {token.description || 'Không có mô tả'}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a href={bagsUrl} target="_blank" rel="noopener noreferrer"
            style={{
              fontSize: 12, padding: '4px 10px', borderRadius: 6,
              background: isHot ? '#dc2626' : '#111827',
              color: '#fff', textDecoration: 'none', fontWeight: 500
            }}>
            Xem trên Bags →
          </a>
          {token.twitter && (
            <a href={`https://x.com/${token.twitter.replace('@','')}`}
              target="_blank" rel="noopener noreferrer"
              style={{
                fontSize: 12, padding: '4px 10px', borderRadius: 6,
                border: '1px solid #e5e7eb', color: '#374151', textDecoration: 'none'
              }}>
              X / Twitter
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
