# PoE2 Juice Calculator

A comprehensive calculator for Path of Exile 2 group play, helping you track costs, manage loot, and maximize profits from juiced map runs.

## Features

- **Divine Currency Support**: Track both divines and exalts with automatic conversion
- **Juice Configuration**: Set up juice nodes per setup and total costs
- **Waystone Management**: Track Juiced and Super Juiced waystone costs
- **Map Tally**: Count your runs and see real-time cost breakdowns
- **Player Splits**: Calculate loot and profit splits for 2-6 players
- **Crafting Guides**: Built-in tips for crafting waystones and juicing towers
- **Persistent Storage**: All settings and data saved to localStorage

## Live Demo

🌐 **[Try it live on GitHub Pages](https://dqce.github.io/poe2-juice-calculator/)**

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Dqce/poe2-juice-calculator.git
cd poe2-juice-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) to view it in the browser

## Usage

1. **Configure Settings**: Set up juice costs, waystone prices, and divine exchange rate
2. **Add Maps**: Use the tally panel to track your juiced and super juiced map runs
3. **Input Loot**: Enter your loot value in divines and exalts
4. **Split Profits**: Choose how many players to split between (2-6)
5. **View Results**: See real-time profit/loss calculations and per-player splits

## Features in Detail

### Currency System
- Supports both divine orbs and exalts
- Automatic conversion between currencies
- Configurable divine price (default: 165 exalts)
- Smart display format (shows "2 divines 15 exalts" instead of "345 exalts")

### Cost Tracking
- **Waystone Costs**: Separate tracking for Juiced (120 ex) and Super Juiced (320 ex) waystones
- **Juice Setup**: Pro-rated cost per map based on total setup cost and nodes
- **Real-time Updates**: All calculations update automatically as you input data

### Group Play Support
- **Player Splits**: Calculate fair distribution for 2-6 players
- **Profit Tracking**: See individual profit/loss per player
- **Persistent Data**: All settings and tallies saved between sessions

### Crafting Guides
- **Waystone Crafting**: Step-by-step guide for crafting optimal waystones
- **Tower Juicing**: Tips for efficient tower setup and tablet usage
- **Modal Interface**: Clean, accessible guides that don't clutter the main interface

## Technology Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **CSS3** with custom styling and animations
- **GitHub Pages** for hosting
- **GitHub Actions** for automated deployment

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you find this calculator helpful, please consider starring the repository! 

For issues or feature requests, please open an issue on GitHub.