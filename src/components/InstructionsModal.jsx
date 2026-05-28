import { useState } from 'react'
import './InstructionsModal.css'

// Componente para mostrar texto em LIBRAS
const LibrasText = ({ text }) => {
  return (
    <div className="libras-text">
      {text.split('').map((letter, index) => {
        const isCedilla = letter === 'Ç'
        const isATilde = letter === 'Ã'
        const isAAcute = letter === 'Á'
        const isEAcute = letter === 'É'
        const isACircumflex = letter === 'Â'
        const isEGrave = letter === 'È'
        let displayLetter = letter
        let specialClass = ''
        
        if (isCedilla) {
          displayLetter = '🤏'
          specialClass = 'trembling'
        } else if (isATilde) {
          displayLetter = 'A'
          specialClass = 'tilde'
        } else if (isAAcute) {
          displayLetter = 'A'
          specialClass = 'acute'
        } else if (isEAcute) {
          displayLetter = 'E'
          specialClass = 'acute'
        } else if (isACircumflex) {
          displayLetter = '👐'
          specialClass = 'trembling'
        } else if (isEGrave) {
          displayLetter = '🤚'
          specialClass = 'accent'
        }
        
        return (
          <span 
            key={index} 
            className={`libras-letter ${specialClass}`}
          >
            {displayLetter}
          </span>
        )
      })}
    </div>
  )
}

// Componente para mostrar palavra em LIBRAS
const LibrasWord = ({ word, className = '' }) => {
  return (
    <div className={`libras-word ${className}`}>
      {word.split('').map((letter, index) => {
        const isCedilla = letter === 'Ç'
        const isATilde = letter === 'Ã'
        const isAAcute = letter === 'Á'
        const isEAcute = letter === 'É'
        const isACircumflex = letter === 'Â'
        const isEGrave = letter === 'È'
        let displayLetter = letter
        let specialClass = ''
        
        if (isCedilla) {
          displayLetter = '🤏'
          specialClass = 'trembling'
        } else if (isATilde) {
          displayLetter = 'A'
          specialClass = 'tilde'
        } else if (isAAcute) {
          displayLetter = 'A'
          specialClass = 'acute'
        } else if (isEAcute) {
          displayLetter = 'E'
          specialClass = 'acute'
        } else if (isACircumflex) {
          displayLetter = '👐'
          specialClass = 'trembling'
        } else if (isEGrave) {
          displayLetter = '🤚'
          specialClass = 'accent'
        }
        
        return (
          <span 
            key={index} 
            className={`libras-letter ${specialClass}`}
          >
            {displayLetter}
          </span>
        )
      })}
    </div>
  )
}

function InstructionsModal({ isOpen, onClose, gameMode }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content portuguese-mode" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <h2>Como Jogar</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="modal-body">
          <div className="mode-info aprendiz-info">
            <span className="mode-icon">📚</span>
            <span className="mode-description">
              {gameMode === 'aprendiz' ? 'Modo Aprendiz: Aprenda LIBRAS jogando!' : 'Modo LIBRAS: Jogo em Língua de Sinais'}
            </span>
          </div>
          
          <div className="instruction-section">
            <div className="section-title">
              <span className="section-icon">🎯</span>
              <h3>Objetivo</h3>
            </div>
            <div className="section-text">
              <p>Adivinhe a palavra secreta em 6 tentativas ou menos</p>
            </div>
          </div>

          <div className="instruction-section">
            <div className="section-title">
              <span className="section-icon">👐</span>
              <h3>Sinais LIBRAS</h3>
            </div>
            <div className="section-text">
              <p>Este jogo usa sinais da Língua Brasileira de Sinais (LIBRAS)</p>
              <p className="tip">
                {gameMode === 'aprendiz' 
                  ? '💡 No modo Aprendiz, você verá letras abaixo dos sinais para ajudar a aprender LIBRAS!'
                  : '💡 Clique no botão 🎬 para ver instruções visuais em LIBRAS!'
                }
              </p>
            </div>
          </div>

          <div className="instruction-section">
            <div className="section-title">
              <span className="section-icon">📋</span>
              <h3>Regras</h3>
            </div>
            <ul className="rules-list">
              <li>
                <span className="rule-correct">✅</span>
                <div className="rule-text">
                  <strong>Verde:</strong> Sinal correto na posição certa
                </div>
              </li>
              <li>
                <span className="rule-present">🟡</span>
                <div className="rule-text">
                  <strong>Amarelo:</strong> Sinal correto na posição errada
                </div>
              </li>
              <li>
                <span className="rule-absent">⬜</span>
                <div className="rule-text">
                  <strong>Cinza:</strong> Sinal não está na palavra
                </div>
              </li>
            </ul>
          </div>

          <div className="instruction-section">
            <div className="section-title">
              <span className="section-icon">⌨️</span>
              <h3>Como Jogar</h3>
            </div>
            <ul className="how-to-play">
              <li>Use o teclado virtual para inserir os sinais</li>
              <li>Pressione ENTER para confirmar sua tentativa</li>
              <li>Pressione ← (BACKSPACE) para apagar</li>
              <li>Você tem 6 tentativas para acertar a palavra</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-button" onClick={onClose}>
            Entendi!
          </button>
        </div>
      </div>
    </div>
  )
}

export default InstructionsModal