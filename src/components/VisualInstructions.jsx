import React from 'react'
import './VisualInstructions.css'

const VisualInstructions = ({ isOpen, onClose, gameMode }) => {
  if (!isOpen) return null

  return (
    <div className="visual-instructions-overlay" onClick={onClose}>
      <div className="visual-instructions-content" onClick={(e) => e.stopPropagation()}>
        <div className="visual-header">
          <h2 className="visual-title">👐 Como Jogar 🎮</h2>
          <button className="visual-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="visual-body">
          <div className="visual-step">
            <div className="step-icon">🎯</div>
            <div className="step-content">
              <div className="step-visual">
                <div className="mini-grid">
                  <div className="mini-cell empty"></div>
                  <div className="mini-cell empty"></div>
                  <div className="mini-cell empty"></div>
                  <div className="mini-cell empty"></div>
                  <div className="mini-cell empty"></div>
                </div>
              </div>
              <div className="step-indicator">
                <span className="indicator-arrow">⬇️</span>
              </div>
            </div>
          </div>

          <div className="visual-step">
            <div className="step-icon">👐</div>
            <div className="step-content">
              <div className="step-visual">
                <div className="mini-keyboard">
                  <div className="mini-key">A</div>
                  <div className="mini-key">B</div>
                  <div className="mini-key">C</div>
                </div>
              </div>
              <div className="step-indicator">
                <span className="indicator-arrow">⬇️</span>
              </div>
            </div>
          </div>

          <div className="visual-step">
            <div className="step-icon">✅</div>
            <div className="step-content">
              <div className="step-visual">
                <div className="mini-grid">
                  <div className="mini-cell correct">A</div>
                  <div className="mini-cell present">B</div>
                  <div className="mini-cell absent">C</div>
                  <div className="mini-cell empty"></div>
                  <div className="mini-cell empty"></div>
                </div>
              </div>
              <div className="color-legend">
                <div className="legend-item">
                  <div className="legend-color correct"></div>
                  <span className="legend-icon">✓</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color present"></div>
                  <span className="legend-icon">?</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color absent"></div>
                  <span className="legend-icon">✗</span>
                </div>
              </div>
            </div>
          </div>

          <div className="visual-step">
            <div className="step-icon">🎉</div>
            <div className="step-content">
              <div className="step-visual">
                <div className="mini-grid">
                  <div className="mini-cell correct">A</div>
                  <div className="mini-cell correct">B</div>
                  <div className="mini-cell correct">C</div>
                  <div className="mini-cell correct">D</div>
                  <div className="mini-cell correct">E</div>
                </div>
              </div>
              <div className="step-indicator">
                <span className="indicator-star">⭐</span>
              </div>
            </div>
          </div>
        </div>

        <div className="visual-footer">
          <button className="visual-button" onClick={onClose}>
            <span className="button-icon">👍</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default VisualInstructions