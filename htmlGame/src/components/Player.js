import React, { useEffect, useState } from 'react';
import { Circle, Group, Rect, Line } from 'react-konva';

const Player = ({ x, y, isMoving }) => {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    if (isMoving) {
      const interval = setInterval(() => {
        setAnimationPhase(prev => (prev + 1) % 4);
      }, 150);
      return () => clearInterval(interval);
    }
  }, [isMoving]);

  const legOffset = isMoving ? Math.sin(animationPhase * Math.PI / 2) * 3 : 0;

  return (
    <Group x={x} y={y}>
      {/* Shadow */}
      <Circle
        x={0}
        y={18}
        radius={12}
        fill="#000"
        opacity={0.2}
        listening={false}
      />
      
      {/* Body */}
      <Circle
        x={0}
        y={-2}
        radius={12}
        fill="#FFD700"
        stroke="#FFA500"
        strokeWidth={2}
        shadowBlur={5}
        shadowColor="#000"
        shadowOpacity={0.3}
      />
      
      {/* Shirt/Body detail */}
      <Rect
        x={-8}
        y={-2}
        width={16}
        height={10}
        fill="#4A90E2"
        cornerRadius={[0, 0, 8, 8]}
      />
      
      {/* Head */}
      <Circle
        x={0}
        y={-12}
        radius={10}
        fill="#FFDBAC"
        stroke="#E6C99A"
        strokeWidth={1.5}
      />
      
      {/* Hair */}
      <Circle
        x={0}
        y={-18}
        radius={8}
        fill="#8B4513"
        listening={false}
      />
      
      {/* Eyes */}
      <Circle
        x={-4}
        y={-14}
        radius={2}
        fill="#000"
      />
      <Circle
        x={4}
        y={-14}
        radius={2}
        fill="#000"
      />
      
      {/* Smile */}
      <Line
        points={[-4, -10, 0, -8, 4, -10]}
        stroke="#000"
        strokeWidth={1.5}
        lineCap="round"
        lineJoin="round"
        tension={0.5}
      />
      
      {/* Arms */}
      <Rect
        x={-14}
        y={-4}
        width={4}
        height={12}
        fill="#FFDBAC"
        cornerRadius={2}
        rotation={isMoving ? -legOffset : 0}
      />
      <Rect
        x={10}
        y={-4}
        width={4}
        height={12}
        fill="#FFDBAC"
        cornerRadius={2}
        rotation={isMoving ? legOffset : 0}
      />
      
      {/* Legs */}
      <Rect
        x={-6}
        y={8}
        width={4}
        height={10}
        fill="#2C3E50"
        cornerRadius={[0, 0, 2, 2]}
        offsetX={legOffset}
      />
      <Rect
        x={2}
        y={8}
        width={4}
        height={10}
        fill="#2C3E50"
        cornerRadius={[0, 0, 2, 2]}
        offsetX={-legOffset}
      />
      
      {/* Movement particles */}
      {isMoving && (
        <>
          <Circle
            x={-6}
            y={20}
            radius={2}
            fill="#4CAF50"
            opacity={0.5 + Math.sin(animationPhase * Math.PI / 2) * 0.2}
            listening={false}
          />
          <Circle
            x={6}
            y={22}
            radius={2}
            fill="#4CAF50"
            opacity={0.3 + Math.sin(animationPhase * Math.PI / 2) * 0.2}
            listening={false}
          />
        </>
      )}
    </Group>
  );
};

export default Player;

