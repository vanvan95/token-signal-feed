import { useState } from 'react'
import { useBagsFeed } from './useBagsFeed'
import { TokenCard } from './TokenCard'
import { TokenModal } from './TokenModal'

const FILTERS = [
  { key: 'all',      label: 'Tất cả' },
  { key: 'hot',      label: '🔥 Hot' },
  { key: 'new',      label: '🟢 New' },
  { key: 'active',   label: 'Active' },
  { key: 'migrated', label: '⭐ Migrated' },
]

export default function App() {
  const { tokens, loading, error, lastUpdated, refresh } = useBagsFeed()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'all'
    ? tokens
    : tokens.filter(t => t.signal === filter)

  const countOf = (key) => tokens.filter(t => t.signal === key).length

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px', fontFamily: 'sans-serif' }}>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 4px' }}>
          🎒 Bags Token Signal Feed
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, color: '#6b7280' }}>
            {lastUpdated
              ? `Cập nhật lúc ${lastUpdated.toLocaleTimeString('vi-VN')}`
              : 'Đang tải...'}
          </span>
          <button onClick={refresh} style={{
            fontSize: 12, padding: '3px 10px', borderRadius: 6,
            border: '1px solid #e5e7eb', background: 'transparent',
            cursor: 'pointer', color: '#374151'
          }}>
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {FILTERS.map(f => {
          const count = f.key !== 'all' ? countOf(f.key) : tokens.length
          const isHotTab = f.key === 'hot'
          const isActive = filter === f.key
          return (
            <button key={f.key} onClick={() => setFilter(f.key)} style={{
              fontSize: 13, padding: '6px 14px', borderRadius: 99, cursor: 'pointer',
              border: isActive ? `1px solid ${isHotTab ? '#dc2626' : '#111827'}` : '1px solid #e5e7eb',
              background: isActive ? (isHotTab ? '#dc2626' : '#111827') : 'transparent',
              color: isActive ? '#fff' : '#374151',
              fontWeight: isActive ? 600 : 400,
              transition: 'all 0.15s'
            }}>
              {f.label}
              <span style={{ marginLeft: 6, fontSize: 11, opacity: 0.75 }}>({count})</span>
            </button>
          )
        })}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 48, color: '#9ca3af' }}>
          Đang tải dữ liệu từ Bags...
        </div>
      )}

      {/* Lỗi */}
      {error && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: 8, padding: '12px 16px', marginBottom: 16,
          color: '#dc2626', fontSize: 13
        }}>
          ⚠️ Lỗi: {error}
        </div>
      )}

      {/* Danh sách token — click để mở modal */}
      {!loading && !error && (
        <>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
            {filtered.length} token
            {filter === 'hot' && filtered.length > 0 && (
              <span style={{ color: '#dc2626', marginLeft: 6 }}>— token có fees cao nhất 🔥</span>
            )}
            <span style={{ marginLeft: 8, color: '#9ca3af' }}>· Click để xem chi tiết</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 48, color: '#9ca3af' }}>
                Không có token nào trong danh mục này
              </div>
            ) : (
              filtered.map(token => (
                <div key={token.tokenMint} onClick={() => setSelected(token)}
                  style={{ cursor: 'pointer' }}>
                  <TokenCard token={token} />
                </div>
              ))
            )}
          </div>
        </>
      )}

      {/* Modal chi tiết */}
      <TokenModal token={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
