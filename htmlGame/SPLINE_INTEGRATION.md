# Spline Integration Guide

This game now supports **Spline 3D models**! You can create beautiful 3D apartment scenes using Spline and integrate them into the game.

## Quick Start

### Option 1: Use the Demo Scene (Default)
The game includes a placeholder Spline scene URL. To use your own:

1. **Create a Spline Scene:**
   - Go to [spline.design](https://spline.design)
   - Sign up/login
   - Create a new scene
   - Design your apartment with rooms, furniture, and interactive objects

2. **Set Up Interactive Objects:**
   - Name your hazard objects: `hazard_gas`, `hazard_door1`, `hazard_door2`, etc.
   - Name your player object: `player`
   - Make sure objects are positioned correctly in 3D space

3. **Export and Publish:**
   - Click "Export" → "Publish"
   - Copy the published scene URL

4. **Update the Scene URL:**
   - Open `src/components/SplineScene.js`
   - Replace `SCENE_URL` with your published scene URL:
   ```javascript
   const SCENE_URL = 'https://prod.spline.design/YOUR-SCENE-ID/scene.splinecode';
   ```

### Option 2: Use Local Spline File
1. Download your Spline scene as `.splinecode` file
2. Place it in `public/spline-scenes/` folder
3. Update `SCENE_URL` in `SplineScene.js`:
   ```javascript
   const SCENE_URL = '/spline-scenes/your-scene.splinecode';
   ```

## Object Naming Convention

For the game to work properly with your Spline scene, name your objects as follows:

### Hazards
- `hazard_gas` - Gas cylinder
- `hazard_door1` - First door
- `hazard_door2` - Second door
- `hazard_appliance1` - First appliance
- `hazard_appliance2` - Second appliance
- `hazard_wiring` - Loose wiring
- `hazard_light1` - First light
- `hazard_light2` - Second light

### Player
- `player` - The player character

## Features

### Automatic Updates
- **Player Position**: The player position is automatically synced from 2D coordinates to 3D Spline space
- **Hazard States**: Hazards automatically change color/material when fixed
- **Animations**: Unfixed hazards pulse automatically

### Interactive Events
- Click events on hazard objects trigger game interactions
- The game logic remains the same - only the visual layer changes

### Toggle Between Views
- Use the "3D View" / "2D View" toggle buttons in the game header
- Switch between Spline 3D and Konva 2D rendering

## Customization

### Changing Hazard Colors
In `SplineScene.js`, modify the material colors:
```javascript
// When fixed
hazardObject.material.color = '#4CAF50'; // Green

// When unfixed
hazardObject.material.color = '#e74c3c'; // Red
```

### Adjusting Coordinate Mapping
The 2D to 3D coordinate conversion happens here:
```javascript
playerObject.position.x = (playerPosition.x / width) * 10 - 5;
playerObject.position.z = (playerPosition.y / height) * 10 - 5;
```

Adjust the multiplier (`10`) and offset (`-5`) to match your scene scale.

## Troubleshooting

### Scene Not Loading
- Check your internet connection
- Verify the scene URL is correct
- Ensure the scene is published (not just saved)
- Check browser console for errors

### Objects Not Found
- Make sure objects are named correctly in Spline
- Check that object names match the convention above
- Verify objects are visible in the scene

### Interactions Not Working
- Ensure objects have click events enabled in Spline
- Check that objects are not hidden or disabled
- Verify the `onHazardClick` callback is working

## Example Spline Scene Setup

1. **Create Floor Plan:**
   - Add a plane for the floor
   - Create walls using boxes
   - Add room dividers

2. **Add Furniture:**
   - Kitchen: Counter, stove, cabinets
   - Living Room: Sofa, coffee table
   - Bedroom: Bed, dresser
   - Entrance: Door frame

3. **Add Hazards:**
   - Place interactive objects at hazard locations
   - Name them according to convention
   - Make them clickable

4. **Add Player:**
   - Create a simple character model
   - Name it "player"
   - Position it at starting location

5. **Lighting:**
   - Add ambient light
   - Add directional lights for realism
   - Adjust shadows

## Resources

- [Spline Documentation](https://docs.spline.design/)
- [Spline Examples](https://spline.design/examples)
- [React Spline Package](https://www.npmjs.com/package/@splinetool/react-spline)

## Fallback

If Spline fails to load, the game automatically falls back to the 2D Konva view, so gameplay is never interrupted!

