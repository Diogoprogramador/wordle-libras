import React from 'react'
import './LibrasKeyboard.css'

const LibrasKeyboard = ({ onKeyPress, guesses, targetWord, gameMode }) => {
  const keyboard = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ç'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
  ]

  const getKeyStatus = (letter) => {
    if (letter === 'ENTER' || letter === 'BACKSPACE') return 'special'
    
    for (const guess of guesses) {
      const index = guess.indexOf(letter)
      if (index !== -1) {
        if (letter === targetWord[index]) return 'correct'
        if (targetWord.includes(letter)) return 'present'
        return 'absent'
      }
    }
    return 'default'
  }

  const getRowColor = (rowIndex) => {
    switch(rowIndex) {
      case 0: return 'row-blue'    // Q-P: Azul vibrante
      case 1: return 'row-purple'  // A-Ç: Roxo vibrante
      case 2: return 'row-orange'  // Z-M: Laranja vibrante
      default: return 'row-blue'
    }
  }

  // Componente para mostrar o sinal de LIBRAS em uma tecla
  const LibrasKeySign = ({ letter, gameMode }) => {
    const isCedilla = letter === 'Ç'
    const isATilde = letter === 'Ã'
    const isAAcute = letter === 'Á'
    const isEAcute = letter === 'É'
    const isACircumflex = letter === 'Â'
    const isEGrave = letter === 'È'
    let signLetter = letter
    let isTrembling = false
    let isTilde = false
    let isAcute = false
    let isAccent = false
    let displayLetter = letter
    
    if (isCedilla) {
      signLetter = '🤏'
      isTrembling = true
    } else if (isATilde) {
      signLetter = 'A'
      displayLetter = 'Ã'
      isTilde = true
    } else if (isAAcute) {
      signLetter = 'A'
      displayLetter = 'Á'
      isAcute = true
    } else if (isEAcute) {
      signLetter = 'E'
      displayLetter = 'É'
      isAcute = true
    } else if (isACircumflex) {
      signLetter = '👐'
      isTrembling = true
      displayLetter = 'Â'
    } else if (isEGrave) {
      signLetter = '🤚'
      displayLetter = 'È'
      isAccent = true
    }
    
    return (
      <div className={`key-sign ${isTrembling ? 'trembling' : ''} ${isTilde ? 'tilde' : ''} ${isAcute ? 'acute' : ''} ${isAccent ? 'accent' : ''} ${gameMode}`}>
        <div className="key-emoji">{signLetter}</div>
        {gameMode === 'aprendiz' && <div className="key-letter">{displayLetter}</div>}
      </div>
    )
  }

  return (
    <div className={`keyboard ${gameMode}`}>
      {keyboard.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key) => (
            <button
              key={key}
              className={`key ${getKeyStatus(key)} ${getRowColor(rowIndex)}`}
              onClick={() => onKeyPress(key)}
            >
              {key === 'ENTER' ? (
                <div className="special-key">
                  <div className="special-icon">↵</div>
                  <div className="special-text">ENTER</div>
                  <div className="special-arrow">⬇️</div>
                </div>
              ) : key === 'BACKSPACE' ? (
                <div className="special-key">
                  <div className="special-icon">←</div>
                  <div className="special-text">APAGAR</div>
                  <div className="special-arrow">⬅️</div>
                </div>
              ) : (
                <LibrasKeySign letter={key} gameMode={gameMode} />
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

export default LibrasKeyboard
