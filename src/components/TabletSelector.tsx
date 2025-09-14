import React from 'react'

interface Config {
  towerSetupCost: number
  towerMapsCount: number
  littleJuicedCost: number
  semiJuicedCost: number
  fullyJuicedCost: number
  breachTabletCost: number
  irradiatedTabletCost: number
  otherTabletCost: number
  gigaTabletCost: number
}

interface SelectedTablet {
  id: string
  quantity: number
}

interface TabletSelectorProps {
  selectedTablets: SelectedTablet[]
  config: Config
  updateTabletQuantity: (tabletId: string, quantity: number) => void
  toggleTablet: (tabletId: string) => void
}

const TabletSelector: React.FC<TabletSelectorProps> = ({ 
  selectedTablets, 
  config, 
  updateTabletQuantity, 
  toggleTablet 
}) => {
  const tabletTypes = [
    {
      id: 'breach',
      name: 'Breach Tablet',
      units: 3,
      description: '3 units per map',
      color: '#ff6b6b'
    },
    {
      id: 'irradiated',
      name: 'Irradiated Tablet',
      units: 3,
      description: '3 units per map',
      color: '#4ecdc4'
    },
    {
      id: 'other',
      name: 'Other Tablets',
      description: 'Bath/Ritual/Expedition',
      units: 2,
      color: '#45b7d1'
    },
    {
      id: 'giga',
      name: 'Giga/Rerun Tablet',
      description: 'Allows rerun of Irradiated maps',
      units: 1,
      color: '#f9ca24'
    }
  ]

  return (
    <div className="panel">
      <h2>📜 Tablet Selection</h2>
      <p className="panel-description">
        Select which tablets to use and set quantities. Costs are calculated per map.
      </p>
      
      <div className="tablet-grid">
        {tabletTypes.map(tablet => {
          const isSelected = selectedTablets.some(t => t.id === tablet.id)
          const selectedTablet = selectedTablets.find(t => t.id === tablet.id)
          const quantity = selectedTablet ? selectedTablet.quantity : 0
          const cost = config[`${tablet.id}TabletCost` as keyof Config] as number || 0
          
          return (
            <div 
              key={tablet.id} 
              className={`tablet-card ${isSelected ? 'selected' : ''}`}
              style={{ borderColor: tablet.color }}
            >
              <div className="tablet-header">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleTablet(tablet.id)}
                  className="tablet-checkbox"
                />
                <h4 style={{ color: tablet.color }}>{tablet.name}</h4>
              </div>
              
              <div className="tablet-details">
                <p className="tablet-description">{tablet.description}</p>
                <p className="tablet-units">{tablet.units} units per map</p>
                <p className="tablet-cost">{cost} exalts each</p>
              </div>
              
              {isSelected && (
                <div className="quantity-controls">
                  <label>Quantity per map:</label>
                  <div className="quantity-input-group">
                    <button 
                      className="quantity-btn"
                      onClick={() => updateTabletQuantity(tablet.id, Math.max(0, quantity - 1))}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={quantity}
                      onChange={(e) => updateTabletQuantity(tablet.id, parseInt(e.target.value) || 0)}
                      className="quantity-input"
                    />
                    <button 
                      className="quantity-btn"
                      onClick={() => updateTabletQuantity(tablet.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
              
              <div className="tablet-total">
                {isSelected && quantity > 0 && (
                  <span>Total: {cost * quantity * tablet.units} exalts per map</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TabletSelector
