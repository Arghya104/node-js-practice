# Safety Checklist Game

A 2D/3D React game that teaches employees a safety checklist before leaving home. Players walk through a small apartment and must inspect and fix hazards.

## Features

- 🎮 Interactive 2D/3D game with player movement
- 🎨 **NEW: Spline 3D Models Support** - Use beautiful 3D scenes from Spline
- ✅ Visible safety checklist with progress tracking
- ⏱️ Timed rounds (2 minutes default)
- 🎯 Scoring system with bonuses and penalties
- 💡 Immediate feedback with safety tips
- 📱 Mobile-first responsive design
- ⌨️ Keyboard controls (WASD/Arrow keys)
- 👆 Touch controls for mobile devices
- 🔊 Sound effects for interactions
- 🧪 Unit-testable modular code
- 🔄 Toggle between 2D and 3D views

## Installation

1. **Clone or download the project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## How to Play

1. **Start the game** by clicking the "Start Game" button
2. **Move your character** using:
   - Keyboard: Arrow keys or WASD keys
   - Touch: Swipe on mobile devices
3. **Find and fix hazards** by moving close to them and clicking/tapping:
   - 🔥 Turn off gas cylinder
   - 🚪 Lock all doors
   - ⚡ Unplug appliances
   - 🔌 Secure loose wiring
   - 💡 Switch off unnecessary lights
4. **Complete all checklist items** before time runs out
5. **Avoid mistakes** - clicking already fixed items will reduce your score

## Scoring System

- **+50 points** for each hazard fixed
- **-10 points** for each mistake (clicking already fixed items)
- **Time bonus** = Remaining time × 2 points
- **Win condition**: Complete all checklist items before time runs out

## Game Mechanics

- **Timer**: 2 minutes (120 seconds) to complete all tasks
- **Player Movement**: Smooth movement with collision detection at boundaries
- **Hazard Interaction**: Must be within 50 pixels to interact
- **Visual Feedback**: Hazards pulse when unfixed, show checkmark when fixed
- **Progress Tracking**: Real-time checklist progress bar

## Project Structure

```
src/
├── components/
│   ├── Game.js              # Main game component
│   ├── Player.js            # Player character component
│   ├── Apartment.js         # Apartment layout with hazards
│   ├── Checklist.js         # Checklist UI component
│   └── GameOverModal.js     # Game over modal
├── hooks/
│   ├── useGameLogic.js      # Game state and logic
│   ├── usePlayerMovement.js # Player movement controls
│   └── useSoundEffects.js   # Sound effects management
├── utils/
│   └── hazardInfo.js        # Hazard information and metadata
├── App.js                   # Root component
└── index.js                 # Entry point
```

## Testing

Run tests with:
```bash
npm test
```

## Building for Production

Build the production-ready app:
```bash
npm run build
```

The build folder will contain the optimized production build.

## Technologies Used

- **React 18** - UI framework
- **React Konva** - 2D canvas rendering
- **Konva** - 2D graphics library
- **Spline** - 3D scene rendering (`@splinetool/react-spline`)
- **CSS3** - Styling and animations
- **Web Audio API** - Sound effects

## Using Spline 3D Models

This game supports **Spline 3D models** for a more immersive experience!

### Quick Setup:

1. **Create a Spline Scene:**
   - Go to [spline.design](https://spline.design)
   - Create an apartment scene with rooms and furniture
   - Name your objects: `hazard_gas`, `hazard_door1`, `player`, etc.

2. **Publish Your Scene:**
   - Export → Publish your scene
   - Copy the published URL

3. **Update Scene URL:**
   - Open `src/components/SplineScene.js`
   - Replace `SCENE_URL` with your published scene URL

4. **Toggle Views:**
   - Use the "3D View" / "2D View" buttons in the game header
   - Switch between Spline 3D and Konva 2D rendering

See [SPLINE_INTEGRATION.md](./SPLINE_INTEGRATION.md) for detailed instructions.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adjust Game Difficulty

Edit `src/hooks/useGameLogic.js`:
- `INITIAL_TIME`: Change timer duration (default: 120 seconds)
- `MISTAKE_PENALTY`: Points deducted for mistakes (default: 10)
- `HAZARD_SCORE`: Points for fixing hazards (default: 50)

### Add More Hazards

Edit `src/hooks/useGameLogic.js` in the `initialHazards` array to add more hazards with different positions.

### Modify Hazard Types

Edit `src/utils/hazardInfo.js` to add new hazard types or modify existing ones.

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!

