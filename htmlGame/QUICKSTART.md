# Quick Start Guide

## Installation Steps

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/
   - Version 14 or higher recommended

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to that URL

## Troubleshooting

### Port Already in Use
If port 3000 is busy, React will prompt you to use a different port (e.g., 3001).

### Dependencies Issues
If you encounter dependency errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build for Production
To create a production build:
```bash
npm run build
```
The optimized files will be in the `build` folder.

## Game Controls

- **Desktop:** Use Arrow keys or WASD keys to move
- **Mobile:** Swipe on the screen to move
- **Interaction:** Click/tap on hazards when close to them

## Features Implemented

✅ 2D React game with Konva rendering
✅ Player movement (keyboard + touch)
✅ 5 types of hazards to fix
✅ Visible checklist with progress
✅ Timer (2 minutes)
✅ Scoring system with penalties
✅ Immediate feedback with safety tips
✅ Sound effects
✅ Mobile-responsive design
✅ Modular, testable code structure

Enjoy the game!

