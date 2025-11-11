import React, { useEffect, useState } from 'react';
import { Rect, Group, Text, Circle, Line, Star, RegularPolygon } from 'react-konva';
import { getHazardInfo } from '../utils/hazardInfo';

const Apartment = ({ width, height, hazards, onHazardClick }) => {
  const roomWidth = width / 2;
  const roomHeight = height / 2;
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase(prev => (prev + 0.1) % (Math.PI * 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const renderHazard = (hazard) => {
    const info = getHazardInfo(hazard.type);
    const isFixed = hazard.fixed;
    const pulseRadius = !isFixed ? 25 + Math.sin(pulsePhase) * 3 : 20;
    const pulseOpacity = !isFixed ? 0.3 + Math.sin(pulsePhase) * 0.2 : 0.6;
    
    return (
      <Group
        key={hazard.id}
        x={hazard.x}
        y={hazard.y}
        onClick={() => !isFixed && onHazardClick(hazard.id)}
        onTap={() => !isFixed && onHazardClick(hazard.id)}
        onMouseEnter={(e) => {
          const container = e.target.getStage().container();
          container.style.cursor = isFixed ? 'default' : 'pointer';
        }}
        onMouseLeave={(e) => {
          const container = e.target.getStage().container();
          container.style.cursor = 'default';
        }}
      >
        {/* Glow effect for unfixed hazards */}
        {!isFixed && (
          <Circle
            radius={pulseRadius + 5}
            fill={info.color}
            opacity={pulseOpacity * 0.3}
            listening={false}
          />
        )}
        
        {/* Main hazard circle */}
        <Circle
          radius={pulseRadius}
          fill={isFixed ? '#4CAF50' : info.color}
          stroke={isFixed ? '#2E7D32' : '#fff'}
          strokeWidth={isFixed ? 2 : 3}
          opacity={isFixed ? pulseOpacity : 1}
          shadowBlur={isFixed ? 5 : 10}
          shadowColor={info.color}
          shadowOpacity={0.5}
        />
        
        {/* Inner circle for depth */}
        <Circle
          radius={pulseRadius - 5}
          fill={isFixed ? '#66BB6A' : 'rgba(255, 255, 255, 0.3)'}
          listening={false}
        />
        
        {/* Hazard icon/emoji */}
        <Text
          text={isFixed ? '✓' : info.icon}
          fontSize={isFixed ? 24 : 28}
          x={isFixed ? -12 : -14}
          y={isFixed ? -12 : -14}
          fill={isFixed ? '#fff' : '#fff'}
          fontStyle="bold"
          shadowBlur={2}
          shadowColor="#000"
          shadowOpacity={0.5}
        />
        
        {/* Sparkle effect for fixed hazards */}
        {isFixed && (
          <>
            <Star
              x={-15}
              y={-15}
              numPoints={5}
              innerRadius={3}
              outerRadius={6}
              fill="#FFD700"
              opacity={0.8}
              listening={false}
            />
            <Star
              x={15}
              y={-15}
              numPoints={5}
              innerRadius={2}
              outerRadius={4}
              fill="#FFD700"
              opacity={0.6}
              listening={false}
            />
          </>
        )}
      </Group>
    );
  };

  return (
    <Group>
      {/* Floor with pattern */}
      <Rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="#F5F5DC"
      />
      
      {/* Floor tiles pattern */}
      {Array.from({ length: Math.floor(width / 40) }).map((_, i) => 
        Array.from({ length: Math.floor(height / 40) }).map((_, j) => (
          <Rect
            key={`tile-${i}-${j}`}
            x={i * 40}
            y={j * 40}
            width={40}
            height={40}
            stroke="#E0E0E0"
            strokeWidth={0.5}
            fill={(i + j) % 2 === 0 ? '#F5F5DC' : '#F0F0E0'}
            listening={false}
          />
        ))
      )}
      
      {/* Walls */}
      <Rect
        x={0}
        y={0}
        width={width}
        height={8}
        fill="#8B7355"
        shadowBlur={5}
        shadowColor="#000"
        shadowOpacity={0.2}
      />
      <Rect
        x={0}
        y={0}
        width={8}
        height={height}
        fill="#8B7355"
        shadowBlur={5}
        shadowColor="#000"
        shadowOpacity={0.2}
      />
      <Rect
        x={width - 8}
        y={0}
        width={8}
        height={height}
        fill="#8B7355"
        shadowBlur={5}
        shadowColor="#000"
        shadowOpacity={0.2}
      />
      <Rect
        x={0}
        y={height - 8}
        width={width}
        height={8}
        fill="#8B7355"
        shadowBlur={5}
        shadowColor="#000"
        shadowOpacity={0.2}
      />
      
      {/* Room dividers with doors */}
      <Rect
        x={roomWidth - 4}
        y={0}
        width={8}
        height={height}
        fill="#6B5B4A"
        shadowBlur={3}
        shadowColor="#000"
        shadowOpacity={0.3}
      />
      <Rect
        x={roomWidth - 2}
        y={roomHeight - 40}
        width={4}
        height={40}
        fill="#4A3728"
        cornerRadius={[2, 2, 0, 0]}
      />
      
      <Rect
        x={0}
        y={roomHeight - 4}
        width={width}
        height={8}
        fill="#6B5B4A"
        shadowBlur={3}
        shadowColor="#000"
        shadowOpacity={0.3}
      />
      <Rect
        x={roomWidth - 40}
        y={roomHeight - 2}
        width={40}
        height={4}
        fill="#4A3728"
        cornerRadius={[0, 0, 2, 2]}
      />
      
      {/* Kitchen furniture */}
      <Group>
        {/* Counter */}
        <Rect x={roomWidth * 0.1} y={roomHeight * 0.3} width={roomWidth * 0.35} height={roomHeight * 0.15} 
          fill="#D2691E" cornerRadius={5} shadowBlur={5} shadowColor="#000" shadowOpacity={0.2} />
        <Rect x={roomWidth * 0.1} y={roomHeight * 0.3} width={roomWidth * 0.35} height={8} 
          fill="#8B4513" cornerRadius={[5, 5, 0, 0]} />
        {/* Stove */}
        <Rect x={roomWidth * 0.15} y={roomHeight * 0.35} width={40} height={30} 
          fill="#2C2C2C" cornerRadius={3} />
        <Circle x={roomWidth * 0.15 + 15} y={roomHeight * 0.35 + 15} radius={5} fill="#FF4500" />
        <Circle x={roomWidth * 0.15 + 25} y={roomHeight * 0.35 + 15} radius={5} fill="#FF4500" />
      </Group>
      
      {/* Living Room furniture */}
      <Group>
        {/* Sofa */}
        <Rect x={roomWidth + roomWidth * 0.2} y={roomHeight * 0.4} width={roomWidth * 0.3} height={roomHeight * 0.2} 
          fill="#8B4513" cornerRadius={[10, 10, 5, 5]} shadowBlur={5} shadowColor="#000" shadowOpacity={0.2} />
        <Rect x={roomWidth + roomWidth * 0.2} y={roomHeight * 0.4} width={roomWidth * 0.3} height={15} 
          fill="#654321" cornerRadius={[10, 10, 0, 0]} />
        {/* Coffee table */}
        <Rect x={roomWidth + roomWidth * 0.35} y={roomHeight * 0.65} width={roomWidth * 0.15} height={roomHeight * 0.1} 
          fill="#DEB887" cornerRadius={5} shadowBlur={3} shadowColor="#000" shadowOpacity={0.2} />
      </Group>
      
      {/* Bedroom furniture */}
      <Group>
        {/* Bed */}
        <Rect x={roomWidth * 0.1} y={roomHeight + roomHeight * 0.2} width={roomWidth * 0.4} height={roomHeight * 0.3} 
          fill="#4169E1" cornerRadius={[10, 10, 5, 5]} shadowBlur={5} shadowColor="#000" shadowOpacity={0.2} />
        <Rect x={roomWidth * 0.1} y={roomHeight + roomHeight * 0.2} width={roomWidth * 0.4} height={20} 
          fill="#1E90FF" cornerRadius={[10, 10, 0, 0]} />
        {/* Pillow */}
        <Rect x={roomWidth * 0.15} y={roomHeight + roomHeight * 0.25} width={roomWidth * 0.1} height={roomHeight * 0.08} 
          fill="#F0F8FF" cornerRadius={5} />
      </Group>
      
      {/* Entrance area */}
      <Group>
        {/* Door frame */}
        <Rect x={roomWidth + roomWidth * 0.6} y={roomHeight + roomHeight * 0.1} width={roomWidth * 0.25} height={roomHeight * 0.5} 
          fill="#8B7355" cornerRadius={5} shadowBlur={5} shadowColor="#000" shadowOpacity={0.3} />
        <Rect x={roomWidth + roomWidth * 0.62} y={roomHeight + roomHeight * 0.12} width={roomWidth * 0.21} height={roomHeight * 0.46} 
          fill="#D2691E" cornerRadius={3} />
        {/* Door handle */}
        <Circle x={roomWidth + roomWidth * 0.78} y={roomHeight + roomHeight * 0.35} radius={4} fill="#FFD700" />
      </Group>
      
      {/* Room labels with background */}
      <Group>
        <Rect x={roomWidth / 2 - 45} y={15} width={90} height={25} fill="rgba(255, 255, 255, 0.9)" cornerRadius={5} />
        <Text text="Kitchen" x={roomWidth / 2 - 35} y={20} fontSize={14} fill="#8B4513" fontStyle="bold" />
        
        <Rect x={roomWidth + roomWidth / 2 - 55} y={15} width={110} height={25} fill="rgba(255, 255, 255, 0.9)" cornerRadius={5} />
        <Text text="Living Room" x={roomWidth + roomWidth / 2 - 45} y={20} fontSize={14} fill="#8B4513" fontStyle="bold" />
        
        <Rect x={roomWidth / 2 - 50} y={roomHeight + 15} width={100} height={25} fill="rgba(255, 255, 255, 0.9)" cornerRadius={5} />
        <Text text="Bedroom" x={roomWidth / 2 - 35} y={roomHeight + 20} fontSize={14} fill="#8B4513" fontStyle="bold" />
        
        <Rect x={roomWidth + roomWidth / 2 - 50} y={roomHeight + 15} width={100} height={25} fill="rgba(255, 255, 255, 0.9)" cornerRadius={5} />
        <Text text="Entrance" x={roomWidth + roomWidth / 2 - 35} y={roomHeight + 20} fontSize={14} fill="#8B4513" fontStyle="bold" />
      </Group>

      {/* Render all hazards */}
      {hazards.map(renderHazard)}
    </Group>
  );
};

export default Apartment;

