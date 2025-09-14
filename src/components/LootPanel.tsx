import React, { useState } from 'react'

interface LootPanelProps {
  lootValue: { divines: number; exalts: number }
  setLootValue: (value: { divines: number; exalts: number }) => void
  netProfit: number
  formatCurrency: (totalExalts: number) => string
  divinePrice: number
}

const LootPanel: React.FC<LootPanelProps> = ({ lootValue, setLootValue, netProfit, formatCurrency, divinePrice }) => {
  const [playerCount, setPlayerCount] = useState(2)
  const getProfitClass = (): string => {
    if (netProfit > 0) return 'profit-positive'
    if (netProfit < 0) return 'profit-negative'
    return 'profit-neutral'
  }

  const getProfitLabel = (): string => {
    if (netProfit > 0) return 'Profit'
    if (netProfit < 0) return 'Loss'
    return 'Break Even'
  }

  const updateLootValue = (field: 'divines' | 'exalts', value: string) => {
    // Remove leading zeros and handle empty string
    const cleanValue = value.replace(/^0+/, '') || '0'
    const numValue = parseFloat(cleanValue) || 0
    setLootValue({ ...lootValue, [field]: numValue })
  }

  const totalLootExalts = (lootValue.divines * divinePrice) + lootValue.exalts
  const lootPerPlayer = totalLootExalts / playerCount
  const profitPerPlayer = netProfit / playerCount

  return (
    <div className="panel">
      <h2>💰 Loot & Profit</h2>
      
      <div className="loot-input">
        <label>Loot Value:</label>
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="divines" style={{ display: 'block', fontSize: '0.9rem', color: '#cbd5e0', marginBottom: '4px' }}>
              Divines:
            </label>
            <input
              id="divines"
              type="number"
              value={lootValue.divines || ''}
              onChange={(e) => updateLootValue('divines', e.target.value)}
              min="0"
              step="1"
              placeholder="0"
              style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.3)', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '1rem', fontWeight: '700', color: '#e2e8f0', textAlign: 'center' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="exalts" style={{ display: 'block', fontSize: '0.9rem', color: '#cbd5e0', marginBottom: '4px' }}>
              Exalts:
            </label>
            <input
              id="exalts"
              type="number"
              value={lootValue.exalts || ''}
              onChange={(e) => updateLootValue('exalts', e.target.value)}
              min="0"
              step="1"
              placeholder="0"
              style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.3)', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '1rem', fontWeight: '700', color: '#e2e8f0', textAlign: 'center' }}
            />
          </div>
        </div>
        <div style={{ marginTop: '8px', fontSize: '0.9rem', color: '#a0aec0', textAlign: 'center' }}>
          Total: {formatCurrency(totalLootExalts)}
        </div>
      </div>

      <div className="profit-display">
        <div className={`profit-value ${getProfitClass()}`}>
          {formatCurrency(Math.abs(netProfit))}
        </div>
        <div className="profit-label">
          {getProfitLabel()}
        </div>
        {totalLootExalts > 0 && (
          <div className="loot-info">
            Loot: {formatCurrency(totalLootExalts)}
          </div>
        )}
      </div>

      <div style={{ 
        marginTop: '24px', 
        padding: '20px', 
        background: 'rgba(0,0,0,0.3)', 
        borderRadius: '12px', 
        border: '1px solid rgba(255,255,255,0.1)' 
      }}>
        <h4 style={{ 
          marginBottom: '16px', 
          color: '#e2e8f0', 
          fontSize: '1.1rem',
          textAlign: 'center'
        }}>
          👥 Split Between Players
        </h4>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          marginBottom: '20px',
          flexWrap: 'wrap'
        }}>
          {[2, 3, 4, 5, 6].map(count => (
            <button
              key={count}
              onClick={() => setPlayerCount(count)}
              style={{
                padding: '8px 16px',
                background: playerCount === count 
                  ? 'linear-gradient(145deg, #667eea, #764ba2)' 
                  : 'rgba(0,0,0,0.3)',
                border: `2px solid ${playerCount === count ? '#667eea' : 'rgba(255,255,255,0.2)'}`,
                borderRadius: '6px',
                color: playerCount === count ? 'white' : '#cbd5e0',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                minWidth: '40px'
              }}
            >
              {count}
            </button>
          ))}
        </div>
        
        <div style={{ 
          textAlign: 'center', 
          fontSize: '0.95rem',
          color: '#cbd5e0'
        }}>
          <div>
            <strong style={{ color: '#e2e8f0' }}>Profit per player:</strong> 
            <span style={{ 
              color: profitPerPlayer > 0 ? '#00ff88' : profitPerPlayer < 0 ? '#ff4444' : '#d4af37',
              marginLeft: '8px'
            }}>
              {formatCurrency(Math.abs(profitPerPlayer))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LootPanel
