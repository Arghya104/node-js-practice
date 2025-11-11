import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { useGameLogic } from '../hooks/useGameLogic';
import Checklist from './Checklist';

// Mock the hook
jest.mock('../hooks/useGameLogic');

describe('Checklist Component', () => {
  const mockItems = [
    { label: 'Turn off gas cylinder', type: 'gas', completed: false },
    { label: 'Lock all doors', type: 'door', completed: true },
  ];

  const mockOnStart = jest.fn();
  const mockOnReset = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders checklist items', () => {
    render(
      <Checklist
        items={mockItems}
        onStart={mockOnStart}
        onReset={mockOnReset}
        gameStatus="idle"
      />
    );

    expect(screen.getByText('Turn off gas cylinder')).toBeInTheDocument();
    expect(screen.getByText('Lock all doors')).toBeInTheDocument();
  });

  test('shows progress bar', () => {
    render(
      <Checklist
        items={mockItems}
        onStart={mockOnStart}
        onReset={mockOnReset}
        gameStatus="idle"
      />
    );

    expect(screen.getByText('1 / 2')).toBeInTheDocument();
  });

  test('calls onStart when start button is clicked', () => {
    render(
      <Checklist
        items={mockItems}
        onStart={mockOnStart}
        onReset={mockOnReset}
        gameStatus="idle"
      />
    );

    const startButton = screen.getByText('Start Game');
    fireEvent.click(startButton);
    expect(mockOnStart).toHaveBeenCalledTimes(1);
  });

  test('shows reset button when playing', () => {
    render(
      <Checklist
        items={mockItems}
        onStart={mockOnStart}
        onReset={mockOnReset}
        gameStatus="playing"
      />
    );

    expect(screen.getByText('Reset Game')).toBeInTheDocument();
  });
});

