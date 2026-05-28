import React from 'react'
import './ModeSelector.css'

const ModeSelector = ({ currentMode, onModeChange }) => {
  return (
    <div className="mode-selector">
      <button 
        className={`mode-button ${currentMode === 'libras' ? 'active' : ''}`}
        onClick={() => onModeChange('libras')}
        title="Modo LIBRAS - Para surdos"
      >
        <span className="mode-icon">👐</span>
        <span className="mode-text">LIBRAS</span>
      </button>
      <button 
        className={`mode-button ${currentMode === 'aprendiz' ? 'active' : ''}`}
        onClick={() => onModeChange('aprendiz')}
        title="Modo Aprendiz - Para quem está aprendendo LIBRAS"
      >
        <span className="mode-icon">📚</span>
        <span className="mode-text">APRENDIZ</span>
      </button>
    </div>
  )
}

export default ModeSelector