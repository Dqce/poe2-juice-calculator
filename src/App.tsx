import { useState, useEffect } from 'react'
import './App.css'
import ConfigPanel from './components/ConfigPanel'
import TabletSelector from './components/TabletSelector'
import WaystoneSelector from './components/WaystoneSelector'
import TallyPanel from './components/TallyPanel'
import LootPanel from './components/LootPanel'

interface Config {
  juiceNodesPerSetup: number
  juiceSetupCost: number
  juicedWaystoneCost: number
  abyssWaystoneCost: number
  divinePrice: number
}

interface Tally {
  juiced: number
  abyss: number
}

interface Costs {
  waystoneTotal: number
  juiceTotal: number
  total: number
}

// Helper function to get initial state from localStorage
const getInitialConfig = (): Config => {
  try {
    const savedConfig = localStorage.getItem('poe2-config')
    if (savedConfig) {
      return JSON.parse(savedConfig)
    }
  } catch (e) {
    // If parsing fails, use default
  }
  return {
    juiceNodesPerSetup: 10,
    juiceSetupCost: 850,
    juicedWaystoneCost: 120,
    abyssWaystoneCost: 320,
    divinePrice: 165
  }
}

const getInitialTally = (): Tally => {
  try {
    const savedTally = localStorage.getItem('poe2-tally')
    if (savedTally) {
      return JSON.parse(savedTally)
    }
  } catch (e) {
    // If parsing fails, use default
  }
  return { juiced: 0, abyss: 0 }
}

const getInitialLoot = (): { divines: number; exalts: number } => {
  try {
    const savedLoot = localStorage.getItem('poe2-loot')
    if (savedLoot) {
      return JSON.parse(savedLoot)
    }
  } catch (e) {
    // If parsing fails, use default
  }
  return { divines: 0, exalts: 0 }
}

function App() {
  const [config, setConfig] = useState<Config>(getInitialConfig)
  const [tally, setTally] = useState<Tally>(getInitialTally)
  const [lootValue, setLootValue] = useState<{ divines: number; exalts: number }>(getInitialLoot)

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('poe2-config', JSON.stringify(config))
  }, [config])

  useEffect(() => {
    localStorage.setItem('poe2-tally', JSON.stringify(tally))
  }, [tally])

  useEffect(() => {
    localStorage.setItem('poe2-loot', JSON.stringify(lootValue))
  }, [lootValue])

  const updateConfig = (key: keyof Config, value: string) => {
    setConfig(prev => ({ ...prev, [key]: parseFloat(value) || 0 }))
  }

  const addMap = (type: keyof Tally) => {
    setTally(prev => ({ ...prev, [type]: prev[type] + 1 }))
  }

  const removeMap = (type: keyof Tally) => {
    setTally(prev => ({ ...prev, [type]: Math.max(0, prev[type] - 1) }))
  }

  const resetTally = () => {
    setTally({ juiced: 0, abyss: 0 })
  }

  // Currency conversion functions
  const exaltsToDivines = (exalts: number): { divines: number; remainingExalts: number } => {
    if (isNaN(exalts) || !isFinite(exalts)) {
      return { divines: 0, remainingExalts: 0 }
    }
    const safeDivinePrice = isNaN(config.divinePrice) ? 165 : config.divinePrice
    const divines = Math.floor(exalts / safeDivinePrice)
    const remainingExalts = exalts % safeDivinePrice
    return { divines, remainingExalts }
  }

  const divinesToExalts = (divines: number, exalts: number): number => {
    const safeDivines = isNaN(divines) ? 0 : divines
    const safeExalts = isNaN(exalts) ? 0 : exalts
    const safeDivinePrice = isNaN(config.divinePrice) ? 165 : config.divinePrice
    return (safeDivines * safeDivinePrice) + safeExalts
  }

  const formatCurrency = (totalExalts: number): string => {
    if (isNaN(totalExalts) || !isFinite(totalExalts)) {
      return '0 exalts'
    }
    const { divines, remainingExalts } = exaltsToDivines(totalExalts)
    if (divines > 0) {
      return `${divines} divine${divines !== 1 ? 's' : ''} ${remainingExalts} exalt${remainingExalts !== 1 ? 's' : ''}`
    }
    return `${totalExalts} exalt${totalExalts !== 1 ? 's' : ''}`
  }

  const calculateTotalCost = (): Costs => {
    const waystoneTotal = 
      (tally.juiced * config.juicedWaystoneCost) +
      (tally.abyss * config.abyssWaystoneCost)

    const totalMaps = tally.juiced + tally.abyss
    const juiceCostPerMap = config.juiceSetupCost / config.juiceNodesPerSetup
    const juiceTotal = totalMaps * juiceCostPerMap

    return {
      waystoneTotal,
      juiceTotal,
      total: waystoneTotal + juiceTotal
    }
  }

  const costs = calculateTotalCost()
  const totalLootExalts = divinesToExalts(lootValue.divines, lootValue.exalts)
  const netProfit = totalLootExalts - costs.total

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>⚔️ PoE2 Group Play Juice Calculator</h1>
          <p className="subtitle">by DQCE • Track costs, tally maps, maximize profits</p>
        </div>
      </header>
      
      <main className="app-main">
        <div className="calculator-grid">
          <ConfigPanel config={config} updateConfig={updateConfig} />
          <WaystoneSelector config={config} />
          <TallyPanel 
            tally={tally} 
            addMap={addMap} 
            removeMap={removeMap} 
            resetTally={resetTally}
            costs={costs}
            formatCurrency={formatCurrency}
          />
          <LootPanel 
            lootValue={lootValue} 
            setLootValue={setLootValue} 
            netProfit={netProfit}
            formatCurrency={formatCurrency}
            divinePrice={config.divinePrice}
          />
        </div>
      </main>
    </div>
  )
}

export default App
