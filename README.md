# PoE2 Group Play Juice Calculator

A modern, clean calculator for Path of Exile 2 group play juicing costs and profit tracking.

## Features

### ⚙️ Configuration Panel
- **Tower Setup**: Configure tower cost and number of maps juiced
- **Waystone Costs**: Set costs for Little Juiced, Semi Juiced, and Fully Juiced maps
- **Tablet Costs**: Configure costs for Breach, Irradiated, Other, and Giga/Rerun tablets
- All settings are automatically saved to localStorage

### 🗺️ Waystone Types
- Visual display of different waystone types with their modifiers
- Trade link placeholders for easy access
- Cost information for each type

### 📊 Map Tally
- **Running Session Tracker**: Add/remove maps as you run them
- **Real-time Cost Calculation**: 
  - Waystone costs
  - Pro-rata tower setup costs
  - Tablet costs (automatically calculated based on map type)
- **Reset Session**: Clear all tallies to start fresh

### 💰 Loot & Profit
- **Loot Value Input**: Enter total loot value in exalts
- **Net Profit Calculator**: Automatically calculates profit/loss
- **Visual Indicators**: Green for profit, red for loss, gray for break-even

## Default Values

- **Tower Setup**: 100 exalts for 10 maps
- **Waystones**: Little (10 ex), Semi (40 ex), Fully (300 ex)
- **Tablets**: Breach (45 ex), Irradiated (30 ex), Other (30 ex), Giga (300 ex)

## Usage

1. Configure your costs in the Configuration panel
2. Use the Map Tally to track your running session
3. Enter loot value to see your net profit
4. All data is automatically saved to your browser

## Development

```bash
npm install
npm run dev
```

## Tech Stack

- React 18
- Vite
- Modern CSS with responsive design
- localStorage for data persistence

Built by DQCE for PoE2 group play optimization.