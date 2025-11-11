import React from 'react';
import './Checklist.css';

const Checklist = ({ items, onStart, onReset, gameStatus }) => {
  const completedCount = items.filter(item => item.completed).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="checklist-container">
      <div className="checklist-header">
        <h2>Safety Checklist</h2>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
          <span className="progress-text">
            {completedCount} / {totalCount}
          </span>
        </div>
      </div>

      <div className="checklist-items">
        {items.map((item, index) => (
          <div 
            key={index} 
            className={`checklist-item ${item.completed ? 'completed' : ''}`}
          >
            <span className="checklist-icon">
              {item.completed ? '✓' : '○'}
            </span>
            <span className="checklist-text">{item.label}</span>
            {item.tip && item.completed && (
              <span className="checklist-tip" title={item.tip}>💡</span>
            )}
          </div>
        ))}
      </div>

      <div className="checklist-actions">
        {gameStatus === 'idle' && (
          <button className="btn btn-primary" onClick={onStart}>
            Start Game
          </button>
        )}
        {gameStatus === 'playing' && (
          <button className="btn btn-secondary" onClick={onReset}>
            Reset Game
          </button>
        )}
        {(gameStatus === 'won' || gameStatus === 'lost') && (
          <button className="btn btn-primary" onClick={onReset}>
            Play Again
          </button>
        )}
      </div>
    </div>
  );
};

export default Checklist;

