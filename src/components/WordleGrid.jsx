import React from 'react'
import './WordleGrid.css'

const WordleGrid = ({ guesses, currentGuess, targetWord, gameMode }) => {
  const renderCell = (letter, index, guess, isCurrent = false) => {
    let status = 'empty'
    
    if (!isCurrent && letter) {
      if (letter === targetWord[index]) {
        status = 'correct'
      } else if (targetWord.includes(letter)) {
        // Verifica se a letra já foi contada como correta
        const letterCountInTarget = targetWord.split('').filter(l => l === letter).length
        const letterCountInGuess = guess.split('').filter(l => l === letter).length
        const correctPositions = guess.split('').filter((l, i) => l === letter && l === targetWord[i]).length
        
        // Se ainda tem ocorrências da letra no target que não foram usadas em posições corretas
        if (letterCountInGuess - correctPositions <= letterCountInTarget - correctPositions) {
          status = 'present'
        } else {
          status = 'absent'
        }
      } else {
        status = 'absent'
      }
    }

    return (
      <div key={index} className={`cell ${status} ${gameMode}`}>
        {letter && <LibrasSign letter={letter} gameMode={gameMode} />}
      </div>
    )
  }

  return (
    <div className={`wordle-grid ${gameMode === 'aprendiz' ? 'aprendiz' : ''}`}>
      {guesses.map((guess, rowIndex) => (
        <div key={rowIndex} className="row">
          {Array.from({ length: 5 }).map((_, colIndex) => 
            renderCell(guess[colIndex], colIndex, guess)
          )}
        </div>
      ))}
      
      <div className="row current">
        {Array.from({ length: 5 }).map((_, colIndex) => 
          renderCell(currentGuess[colIndex], colIndex, currentGuess, true)
        )}
      </div>

      {Array.from({ length: 6 - guesses.length - 1 }).map((_, rowIndex) => (
        <div key={`empty-${rowIndex}`} className="row">
          {Array.from({ length: 5 }).map((_, colIndex) => 
            renderCell('', colIndex, '', true)
          )}
        </div>
      ))}
    </div>
  )
}

// Componente para mostrar o sinal de LIBRAS de uma letra
const LibrasSign = ({ letter, gameMode }) => {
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
    isTilde = true
  } else if (isAAcute) {
    signLetter = 'A'
    isAcute = true
  } else if (isEAcute) {
    signLetter = 'E'
    isAcute = true
  } else if (isACircumflex) {
    signLetter = '👐'
    isTrembling = true
  } else if (isEGrave) {
    signLetter = '🤚'
    isAccent = true
  }
  
  return (
    <div className={`libras-sign ${isTrembling ? 'trembling' : ''} ${isTilde ? 'tilde' : ''} ${isAcute ? 'acute' : ''} ${isAccent ? 'accent' : ''} ${gameMode}`}>
      <div className="sign-emoji">{signLetter}</div>
      {gameMode === 'aprendiz' && <div className="sign-letter">{displayLetter}</div>}
    </div>
  )
}

export default WordleGrid
