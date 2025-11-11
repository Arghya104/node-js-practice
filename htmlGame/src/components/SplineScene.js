import React, { useRef, useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import './SplineScene.css';

/**
 * SplineScene Component
 * 
 * Renders a 3D Spline scene for the apartment.
 * You can replace the scene URL with your own Spline scene URL.
 * 
 * To create your own Spline scene:
 * 1. Go to https://spline.design/
 * 2. Create a new scene with an apartment layout
 * 3. Export and publish your scene
 * 4. Replace the scene URL below with your published scene URL
 * 
 * Example scene URL format: https://prod.spline.design/[your-scene-id]/scene.splinecode
 */
const SplineScene = ({ 
  onLoad, 
  onError,
  onHazardClick, 
  hazards = [],
  playerPosition = { x: 0, y: 0 },
  width = 800,
  height = 600 
}) => {
  const splineRef = useRef();
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineError, setSplineError] = useState(null);

  // Replace this URL with your own Spline scene URL
  // Set to null or empty string to disable Spline (will show error message)
  // For demo purposes, using null - you'll need to create your own scene
  const SCENE_URL = null; // Set to your Spline scene URL when ready
  
  // Example: const SCENE_URL = 'https://prod.spline.design/YOUR-SCENE-ID/scene.splinecode';
  
  // Alternative: Use a local Spline file if you've downloaded it
  // const SCENE_URL = '/spline-scenes/apartment.splinecode';

  const handleLoad = (spline) => {
    console.log('Spline scene loaded:', spline);
    splineRef.current = spline;
    setSplineLoaded(true);
    
    // Set up event listeners for interactions
    if (spline) {
      // Example: Find objects in the scene and make them interactive
      // You'll need to name your objects in Spline for this to work
      const objects = spline.findObjectsByName?.('hazard') || [];
      
      objects.forEach((obj, index) => {
        obj.addEventListener('click', () => {
          if (onHazardClick) {
            // Map Spline objects to hazard IDs
            const hazardId = hazards[index]?.id;
            if (hazardId) {
              onHazardClick(hazardId);
            }
          }
        });
      });
    }
    
    if (onLoad) {
      onLoad(spline);
    }
  };

  const handleError = (error) => {
    console.error('Spline loading error:', error);
    setSplineError(error);
    // Call parent error handler if provided
    if (onError) {
      onError(error);
    }
  };

  // Update player position in Spline scene
  // IMPORTANT: All hooks must be called before any conditional returns
  useEffect(() => {
    if (splineRef.current && splineLoaded && playerPosition && SCENE_URL) {
      // Find player object in Spline scene
      // You'll need to name your player object in Spline
      const playerObject = splineRef.current.findObjectByName?.('player');
      
      if (playerObject) {
        // Update player position
        // Note: Spline uses 3D coordinates, so you may need to convert 2D to 3D
        playerObject.position.x = (playerPosition.x / width) * 10 - 5; // Normalize to Spline scale
        playerObject.position.z = (playerPosition.y / height) * 10 - 5;
      }
    }
  }, [playerPosition, splineLoaded, width, height, SCENE_URL]);

  // Update hazard states in Spline scene
  useEffect(() => {
    if (splineRef.current && splineLoaded && hazards.length > 0 && SCENE_URL) {
      hazards.forEach((hazard, index) => {
        // Find hazard object by name (you'll need to name them in Spline)
        const hazardObject = splineRef.current.findObjectByName?.(`hazard_${hazard.id}`);
        
        if (hazardObject) {
          // Update hazard visual state
          if (hazard.fixed) {
            // Change material or visibility when fixed
            hazardObject.visible = true;
            // You can change color/material here
            if (hazardObject.material) {
              hazardObject.material.color = '#4CAF50'; // Green when fixed
            }
          } else {
            // Pulsing effect for unfixed hazards
            const pulse = Math.sin(Date.now() / 200) * 0.1 + 1;
            hazardObject.scale.x = pulse;
            hazardObject.scale.y = pulse;
            hazardObject.scale.z = pulse;
            
            if (hazardObject.material) {
              hazardObject.material.color = '#e74c3c'; // Red when unfixed
            }
          }
        }
      });
    }
  }, [hazards, splineLoaded, SCENE_URL]);

  // Don't render if no scene URL is provided
  if (!SCENE_URL) {
    return (
      <div className="spline-error">
        <div className="error-content">
          <h3>🎨 3D View Not Configured</h3>
          <p>To use the 3D Spline view, you need to:</p>
          <ol>
            <li>Create a scene at <a href="https://spline.design" target="_blank" rel="noopener noreferrer">spline.design</a></li>
            <li>Export and publish your scene</li>
            <li>Open <code>src/components/SplineScene.js</code></li>
            <li>Replace <code>SCENE_URL</code> with your published scene URL</li>
          </ol>
          <p className="error-note">
            <strong>For now:</strong> Use the "2D View" button to play the game with the default 2D graphics.
          </p>
        </div>
      </div>
    );
  }

  if (splineError) {
    return (
      <div className="spline-error">
        <div className="error-content">
          <h3>⚠️ Spline Scene Error</h3>
          <p>Unable to load 3D scene. This could be due to:</p>
          <ul>
            <li>Invalid or corrupted scene file</li>
            <li>Network connection issues</li>
            <li>Scene URL is incorrect</li>
            <li>Scene is not published or accessible</li>
          </ul>
          <p className="error-note">
            <strong>Solution:</strong> 
            <br />
            1. Check your internet connection
            <br />
            2. Verify the scene URL in <code>SplineScene.js</code>
            <br />
            3. Ensure your Spline scene is published
            <br />
            4. Use the "2D View" button to continue playing
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="spline-container" style={{ width, height }}>
      <Spline
        scene={SCENE_URL}
        onLoad={handleLoad}
        onError={handleError}
        style={{ width: '100%', height: '100%' }}
      />
      
      {/* Overlay for 2D UI elements if needed */}
      {splineLoaded && (
        <div className="spline-overlay">
          {/* You can add 2D UI overlays here */}
        </div>
      )}
    </div>
  );
};

export default SplineScene;