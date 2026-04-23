import { useState, useEffect } from 'react'

const API_BASE = '/bags-api/api/v1'
const API_KEY = import.meta.env.VITE_BAGS_API_KEY

async function fetchFromBags(endpoint) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'x-api-key': API_KEY }
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error || 'API error')
  return data.response
}

async function fetchFees(tokenMint) {
  try {
    const data = await fetchFromBags(
      `/token-launch/lifetime-fees?tokenMint=${tokenMint}`
    )
    const result = Number(data) || (Number(data?.totalFees) ?? 0)
    return result
  } catch {
    return 0
  }
}

const HOT_THRESHOLD = 100_000_000

function getSignal(token, migratedMints, fees) {
  if (fees >= HOT_THRESHOLD) return 'hot'
  if (migratedMints.has(token.tokenMint)) return 'migrated'
  if (token.status === 'PRE_LAUNCH') return 'new'
  return 'active'
}

export function useBagsFeed() {
  const [tokens, setTokens] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchAll = async () => {
    try {
      const [feed, pools] = await Promise.all([
        fetchFromBags('/token-launch/feed'),
        fetchFromBags('/solana/bags/pools?onlyMigrated=true')
      ])
      const migratedMints = new Set(pools.map(p => p.tokenMint))
      const top20 = feed.slice(0, 20)
      const rest = feed.slice(20)
      const feesResults = await Promise.all(
        top20.map(token => fetchFees(token.tokenMint))
      )
      const enrichedTop = top20.map((token, i) => {
        const fee = Number(feesResults[i]) || 0
        return {
          ...token,
          fees: fee,
          feesSOL: (fee / 1_000_000_000).toFixed(4),
          signal: getSignal(token, migratedMints, fee)
        }
      })
      const enrichedRest = rest.map(token => ({
        ...token,
        fees: 0,
        feesSOL: '0.0000',
        signal: getSignal(token, migratedMints, 0)
      }))
      const all = [...enrichedTop, ...enrichedRest]
      all.sort((a, b) => {
        if (a.signal === 'hot' && b.signal !== 'hot') return -1
        if (b.signal === 'hot' && a.signal !== 'hot') return 1
        return b.fees - a.fees
      })
      setTokens(all)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 30000)
    return () => clearInterval(interval)
  }, [])

  return { tokens, loading, error, lastUpdated, refresh: fetchAll }
}
