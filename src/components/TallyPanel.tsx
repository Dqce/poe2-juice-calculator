import React from 'react'

interface Tally {
  juiced: number
  abyss: number
}

interface Costs {
  waystoneTotal: number
  juiceTotal: number
  total: number
}

interface TallyPanelProps {
  tally: Tally
  addMap: (type: keyof Tally) => void
  removeMap: (type: keyof Tally) => void
  resetTally: () => void
  costs: Costs
  formatCurrency: (totalExalts: number) => string
}

const TallyPanel: React.FC<TallyPanelProps> = ({ 
  tally, 
  addMap, 
  removeMap, 
  resetTally, 
  costs,
  formatCurrency
}) => {
  const mapTypes: Array<{ key: keyof Tally; name: string; color: string }> = [
    { key: 'juiced', name: 'Juiced', color: '#48bb78' },
    { key: 'abyss', name: 'Super Juiced', color: '#f56565' }
  ]

  const totalMaps = tally.juiced + tally.abyss

  return (
    <div className="panel">
      <h2>📊 Map Tally</h2>
      
      <div className="tally-section">
        <h3>Running Session</h3>
        {mapTypes.map(mapType => (
          <div key={mapType.key} className="map-controls">
            <div className="map-info">
              <div className="map-name" style={{ color: mapType.color }}>
                {mapType.name}
              </div>
              <div className="map-count">{tally[mapType.key]}</div>
            </div>
            <div className="control-buttons">
              <button 
                className="btn btn-primary btn-small"
                onClick={() => addMap(mapType.key)}
              >
                + Add
              </button>
              <button 
                className="btn btn-secondary btn-small"
                onClick={() => removeMap(mapType.key)}
                disabled={tally[mapType.key] === 0}
              >
                - Remove
              </button>
            </div>
          </div>
        ))}
        
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <button 
            className="btn btn-danger"
            onClick={resetTally}
            disabled={totalMaps === 0}
          >
            Reset Session
          </button>
        </div>
      </div>

      <div style={{ 
        background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%)',
        borderRadius: '12px',
        padding: '20px',
        border: '2px solid #d4af37',
        boxShadow: '0 4px 20px rgba(212, 175, 55, 0.2)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          height: '3px',
          background: 'linear-gradient(90deg, transparent, #d4af37, transparent)'
        }} />
        
        <h3 style={{ 
          marginBottom: '20px', 
          textAlign: 'center', 
          color: '#d4af37',
          fontSize: '1.3rem',
          fontWeight: '700',
          textShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
        }}>
          💰 Cost Analysis
        </h3>
        
        <div style={{ display: 'grid', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 16px',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <span style={{ color: '#cbd5e0', fontWeight: '500' }}>Waystones:</span>
            <span style={{ color: '#e2e8f0', fontWeight: '600', fontSize: '1.1rem' }}>
              {formatCurrency(costs.waystoneTotal)}
            </span>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 16px',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <span style={{ color: '#cbd5e0', fontWeight: '500' }}>Juice Setup:</span>
            <span style={{ color: '#e2e8f0', fontWeight: '600', fontSize: '1.1rem' }}>
              {formatCurrency(costs.juiceTotal)}
            </span>
          </div>
        </div>
        
        <div style={{
          padding: '16px',
          background: 'linear-gradient(135deg, #ffa500, #ffb84d)',
          borderRadius: '8px',
          textAlign: 'center',
          marginBottom: '16px',
          boxShadow: '0 4px 15px rgba(255, 165, 0, 0.3)'
        }}>
          <div style={{ color: '#0a0a0a', fontWeight: '700', fontSize: '1.2rem' }}>
            Total: {formatCurrency(costs.total)}
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default TallyPanel
