import React, { useState } from 'react'

interface Config {
  juiceNodesPerSetup: number
  juiceSetupCost: number
  juicedWaystoneCost: number
  abyssWaystoneCost: number
}

interface WaystoneSelectorProps {
  config: Config
}

const WaystoneSelector: React.FC<WaystoneSelectorProps> = ({ config }) => {
  const [showCraftingModal, setShowCraftingModal] = useState(false)
  const [showJuicingModal, setShowJuicingModal] = useState(false)
  const waystoneTypes = [
    {
      id: 'juiced',
      name: 'Juiced',
      costKey: 'juicedWaystoneCost' as keyof Config,
      modifiers: ['Paranoia/Guilt Distil', 'Omen of Chaotic Rarity', 'Prefix Desecrate 6 mods'],
      tradeLink: null,
      color: '#48bb78'
    },
    {
      id: 'abyss',
      name: 'Super Juiced',
      costKey: 'abyssWaystoneCost' as keyof Config,
      modifiers: ['Paranoia/Guilt Distil', 'Omen of Chaotic Rarity', 'Overrun by Abyss 6 mods'],
      tradeLink: 'https://www.pathofexile.com/trade2/search/poe2/Rise%20of%20the%20Abyssal/d83Jl69pFJ',
      color: '#f56565'
    }
  ]

  return (
    <div className="panel">
      <h2>🗺️ Waystone Types</h2>
      <p className="panel-description">
        Different waystone types with their modifiers. Costs are configured in the settings panel.
      </p>
      
      <div className="waystone-grid">
        {waystoneTypes.map(waystone => (
          <div 
            key={waystone.id} 
            className="waystone-card"
            style={{ borderColor: waystone.color }}
          >
            <h4 style={{ color: waystone.color }}>{waystone.name}</h4>
            <div className="cost" style={{ color: waystone.color }}>
              {config[waystone.costKey]} exalts
            </div>
            <div className="modifiers">
              {waystone.modifiers.map((modifier, index) => (
                <span key={index} className="modifier-tag">{modifier}</span>
              ))}
            </div>
            {waystone.tradeLink && (
              <a href={waystone.tradeLink} className="trade-link" target="_blank" rel="noopener noreferrer">
                Trade Link
              </a>
            )}
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '50px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px' 
      }}>
        <button
          onClick={() => setShowCraftingModal(true)}
          style={{
            padding: '16px',
            background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '2px solid #d4af37',
            borderRadius: '8px',
            color: '#d4af37',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(212, 175, 55, 0.2)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.2)'
          }}
        >
          Crafting Waystones
        </button>
        
        <button
          onClick={() => setShowJuicingModal(true)}
          style={{
            padding: '16px',
            background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '2px solid #667eea',
            borderRadius: '8px',
            color: '#667eea',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.2)'
          }}
        >
          Juicing Towers
        </button>
      </div>

      {/* Crafting Modal */}
      {showCraftingModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '2px solid #d4af37',
            borderRadius: '12px',
            padding: '30px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)'
          }}>
            <h3 style={{ 
              color: '#d4af37', 
              fontSize: '1.5rem', 
              marginBottom: '20px', 
              textAlign: 'center',
              textShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
            }}>
              🔨 Crafting Waystone Steps
            </h3>
            
            <div style={{ fontSize: '0.95rem', color: '#cbd5e0', lineHeight: '1.6' }}>
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#ffa500' }}>1. Slam 6 mods on a T15 waystone</strong>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#ffa500' }}>2. If bad rarity, slam Omen of Chaotic Rarity</strong>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#ffa500' }}>3. Slam prefix desecrate (using prefix omen)</strong>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#ffa500' }}>4. Use 2 paranoia + 1 guilt distil</strong><br/>
                <span style={{ color: '#a0aec0', fontSize: '0.9rem' }}>Unless high rare monsters, then just guilt</span>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#ffa500' }}>5. Omen of Corruption and Vaal</strong>
              </div>
              
              <div style={{ padding: '12px', background: 'rgba(220, 20, 60, 0.1)', borderRadius: '8px', border: '1px solid rgba(220, 20, 60, 0.3)' }}>
                <strong style={{ color: '#ff4444' }}>⚠️ Bricks to avoid:</strong><br/>
                <span style={{ color: '#a0aec0', fontSize: '0.9rem' }}>
                  • Ignited ground<br/>
                  • Monsters take reduced damage from critical hits
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setShowCraftingModal(false)}
              style={{
                marginTop: '20px',
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(145deg, #d4af37, #ffd700)',
                border: 'none',
                borderRadius: '8px',
                color: '#0a0a0a',
                fontSize: '1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Juicing Modal */}
      {showJuicingModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '2px solid #667eea',
            borderRadius: '12px',
            padding: '30px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)'
          }}>
            <h3 style={{ 
              color: '#667eea', 
              fontSize: '1.5rem', 
              marginBottom: '20px', 
              textAlign: 'center',
              textShadow: '0 0 10px rgba(102, 126, 234, 0.5)'
            }}>
              🏗️ Juicing Towers Guide
            </h3>
            
            <div style={{ fontSize: '0.95rem', color: '#cbd5e0', lineHeight: '1.6' }}>
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#667eea' }}>1. Look for 3+ towers close to each other</strong>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#667eea' }}>2. Path around to use as little nodes in the middle if possible</strong>
              </div>
              
              <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                <strong style={{ color: '#667eea' }}>3. Tower with most coverage of most juiced map gets Visions of Paradise tablet</strong>
              </div>
              
              <div style={{ padding: '12px', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '8px', border: '1px solid rgba(102, 126, 234, 0.3)' }}>
                <strong style={{ color: '#667eea' }}>4. Use 7% quantity of items found tablets in the rest</strong>
              </div>
            </div>
            
            <button
              onClick={() => setShowJuicingModal(false)}
              style={{
                marginTop: '20px',
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(145deg, #667eea, #764ba2)',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default WaystoneSelector
