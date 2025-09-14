import React from 'react'

const cleanNumberInput = (value: string): string => {
  // Remove leading zeros and handle empty string
  return value.replace(/^0+/, '') || '0'
}

interface Config {
  juiceNodesPerSetup: number
  juiceSetupCost: number
  juicedWaystoneCost: number
  abyssWaystoneCost: number
  divinePrice: number
}

interface ConfigPanelProps {
  config: Config
  updateConfig: (key: keyof Config, value: string) => void
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, updateConfig }) => {
  return (
    <div className="panel">
      <h2>⚙️ Juice Configuration</h2>
      
      <div className="config-section">
        <h3>Juice Setup</h3>
        <div className="input-group">
          <label>Nodes per Setup:</label>
          <input
            type="number"
            value={config.juiceNodesPerSetup || ''}
            onChange={(e) => updateConfig('juiceNodesPerSetup', cleanNumberInput(e.target.value))}
            min="1"
            step="1"
          />
        </div>
        <div className="input-group">
          <label>Total Setup Cost (exalts):</label>
          <input
            type="number"
            value={config.juiceSetupCost || ''}
            onChange={(e) => updateConfig('juiceSetupCost', cleanNumberInput(e.target.value))}
            min="0"
            step="1"
          />
        </div>
        <p className="panel-description">
          Cost per map: {config.juiceSetupCost / config.juiceNodesPerSetup} exalts
        </p>
      </div>

      <div className="config-section">
        <h3>Waystone Costs</h3>
        <div className="input-group">
          <label>Juiced Waystone (exalts):</label>
          <input
            type="number"
            value={config.juicedWaystoneCost || ''}
            onChange={(e) => updateConfig('juicedWaystoneCost', cleanNumberInput(e.target.value))}
            min="0"
            step="1"
          />
        </div>
        <div className="input-group">
          <label>Abyss Waystone (exalts):</label>
          <input
            type="number"
            value={config.abyssWaystoneCost || ''}
            onChange={(e) => updateConfig('abyssWaystoneCost', cleanNumberInput(e.target.value))}
            min="0"
            step="1"
          />
        </div>
      </div>

      <div className="config-section">
        <h3>Currency Exchange</h3>
        <div className="input-group">
          <label>Divine Price (exalts):</label>
          <input
            type="number"
            value={config.divinePrice || ''}
            onChange={(e) => updateConfig('divinePrice', cleanNumberInput(e.target.value))}
            min="1"
            step="1"
          />
        </div>
        <p className="panel-description">
          Current rate: 1 divine = {config.divinePrice} exalts
        </p>
      </div>
    </div>
  )
}

export default ConfigPanel
