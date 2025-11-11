import React from 'react';
import './GameOverModal.css';

const GameOverModal = ({ type, score, mistakes, onReset }) => {
  const isWon = type === 'won';

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className={`modal-header ${isWon ? 'won' : 'lost'}`}>
          <h2>{isWon ? '🎉 Congratulations!' : '⏰ Time\'s Up!'}</h2>
        </div>
        <div className="modal-body">
          <p className="modal-message">
            {isWon 
              ? 'You completed all safety checks! Your home is safe.'
              : 'You ran out of time. Remember to check all safety items before leaving!'}
          </p>
          <div className="modal-stats">
            <div className="modal-stat">
              <span className="modal-stat-label">Final Score:</span>
              <span className="modal-stat-value">{score}</span>
            </div>
            <div className="modal-stat">
              <span className="modal-stat-label">Mistakes:</span>
              <span className="modal-stat-value">{mistakes}</span>
            </div>
          </div>
          {!isWon && (
            <div className="safety-tips">
              <h3>Safety Tips:</h3>
              <ul>
                <li>Always turn off gas cylinders before leaving</li>
                <li>Lock all doors and windows</li>
                <li>Unplug unnecessary appliances</li>
                <li>Check for loose wiring</li>
                <li>Switch off unnecessary lights</li>
              </ul>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onReset}>
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;

