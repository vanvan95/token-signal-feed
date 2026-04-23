const SIGNAL_CONFIG = {
  hot:      { label: '🔥 HOT',      bg: '#fef2f2', color: '#dc2626', border: '#fca5a5' },
  new:      { label: '🟢 NEW',      bg: '#dcfce7', color: '#166534', border: '#86efac' },
  active:   { label: 'ACTIVE',      bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
  migrated: { label: '⭐ MIGRATED', bg: '#fef9c3', color: '#854d0e', border: '#fcd34d' },
}

function InfoRow({ label, value, link }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderBottom: '1px solid #f3f4f6', gap: 12
    }}>
      <span style={{ fontSize: 13, color: '#6b7280', flexShrink: 0 }}>{label}</span>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer"
          style={{ fontSize: 13, color: '#2563eb', textDecoration: 'none',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 260 }}>
          {value}
        </a>
      ) : (
        <span style={{ fontSize: 13, color: '#111827', fontWeight: 500,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 260 }}>
          {value || '—'}
        </span>
      )}
    </div>
  )
}

export function TokenModal({ token, onClose }) {
  if (!token) return null

  const signal = SIGNAL_CONFIG[token.signal] || SIGNAL_CONFIG.active
  const bagsUrl = `https://bags.fm/token/${token.tokenMint}`
  const isHot = token.signal === 'hot'

  // Đóng khi click nền
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div onClick={handleBackdrop} style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 16
    }}>
      <div style={{
        background: '#fff', borderRadius: 16,
        width: '100%', maxWidth: 480,
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
      }}>
        {/* Header modal */}
        <div style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid #f3f4f6',
          display: 'flex', alignItems: 'flex-start', gap: 12
        }}>
          <img
            src={token.image || 'https://placehold.co/56x56/e5e7eb/9ca3af?text=?'}
            alt={token.name}
            style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
            onError={e => { e.target.src = 'https://placehold.co/56x56/e5e7eb/9ca3af?text=?' }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{token.name}</h2>
              <span style={{ fontSize: 13, color: '#6b7280' }}>${token.symbol}</span>
              <span style={{
                fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99,
                background: signal.bg, color: signal.color, border: `1px solid ${signal.border}`
              }}>
                {signal.label}
              </span>
            </div>
            {token.description && (
              <p style={{ fontSize: 13, color: '#6b7280', margin: 0, lineHeight: 1.5 }}>
                {token.description}
              </p>
            )}
          </div>
          {/* Nút đóng */}
          <button onClick={onClose} style={{
            width: 28, height: 28, borderRadius: '50%', border: 'none',
            background: '#f3f4f6', cursor: 'pointer', fontSize: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, color: '#6b7280'
          }}>×</button>
        </div>

        {/* Thông tin chi tiết */}
        <div style={{ padding: '0 20px' }}>

          {/* Fees nổi bật nếu Hot */}
          {isHot && (
            <div style={{
              margin: '16px 0', padding: '12px 16px',
              background: '#fef2f2', borderRadius: 10,
              border: '1px solid #fca5a5',
              display: 'flex', alignItems: 'center', gap: 10
            }}>
              <span style={{ fontSize: 24 }}>🔥</span>
              <div>
                <div style={{ fontSize: 13, color: '#dc2626', fontWeight: 700 }}>
                  {token.feesSOL} SOL fees tích lũy
                </div>
                <div style={{ fontSize: 12, color: '#9ca3af' }}>
                  Token đang hoạt động mạnh
                </div>
              </div>
            </div>
          )}

          {/* Các thông tin dạng bảng */}
          <div style={{ margin: '8px 0 16px' }}>
            <InfoRow label="Trạng thái" value={token.status} />
            <InfoRow label="Fees tích lũy" value={`${token.feesSOL || '0.0000'} SOL`} />
            <InfoRow
              label="Token Mint"
              value={token.tokenMint ? `${token.tokenMint.slice(0,8)}...${token.tokenMint.slice(-6)}` : '—'}
            />
            {token.website && (
              <InfoRow label="Website" value={token.website} link={token.website} />
            )}
            {token.twitter && (
              <InfoRow
                label="Twitter / X"
                value={`@${token.twitter.replace('@','')}`}
                link={`https://x.com/${token.twitter.replace('@','')}`}
              />
            )}
          </div>
        </div>

        {/* Footer buttons */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid #f3f4f6',
          display: 'flex', gap: 8
        }}>
          <a href={bagsUrl} target="_blank" rel="noopener noreferrer"
            style={{
              flex: 1, textAlign: 'center',
              padding: '10px', borderRadius: 8,
              background: isHot ? '#dc2626' : '#111827',
              color: '#fff', textDecoration: 'none',
              fontSize: 14, fontWeight: 600
            }}>
            Xem trên Bags →
          </a>
          <button onClick={onClose} style={{
            padding: '10px 16px', borderRadius: 8,
            border: '1px solid #e5e7eb', background: 'transparent',
            cursor: 'pointer', fontSize: 14, color: '#374151'
          }}>
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}
