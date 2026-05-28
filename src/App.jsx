import { useState, useEffect } from 'react'
import WordleGrid from './components/WordleGrid'
import LibrasKeyboard from './components/LibrasKeyboard'
import LibrasTitle from './components/LibrasTitle'
import InstructionsModal from './components/InstructionsModal'
import VisualInstructions from './components/VisualInstructions'
import ModeSelector from './components/ModeSelector'
import './App.css'

// Lista de palavras para o jogo
const WORDS = ['CASA', 'CARRO', 'LIVRO', 'AMIGO', 'FAMÍLIA', 'ESCOLA', 'COMIDA', 'ÁGUA', 'TEMPO', 'DINHEIRO']

// Componente para mostrar texto em LIBRAS ou em português
const LibrasMessage = ({ text, mode }) => {
  // No modo aprendiz, mostra texto em português + LIBRAS
  // No modo LIBRAS, mostra apenas LIBRAS
  return (
    <div className={`libras-message ${mode}`}>
      {mode === 'aprendiz' && <div className="portuguese-text">{text}</div>}
      <div className="libras-signs">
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
          
          const isSpace = letter === ' '
          return (
            <span 
              key={index} 
              className={`libras-msg-letter ${specialClass} ${isSpace ? 'space' : ''}`}
            >
              {isSpace ? '\u00A0' : displayLetter}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function App() {
  const [targetWord, setTargetWord] = useState('')
  const [guesses, setGuesses] = useState([])
  const [currentGuess, setCurrentGuess] = useState('')
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [message, setMessage] = useState('')
  const [showInstructions, setShowInstructions] = useState(false)
  const [showVisualInstructions, setShowVisualInstructions] = useState(false)
  const [gameMode, setGameMode] = useState('libras') // 'libras' para surdos, 'aprendiz' para ouvintes

  // Inicializar o jogo
  useEffect(() => {
    resetGame()
  }, [])

  const resetGame = () => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)]
    setTargetWord(randomWord)
    setGuesses([])
    setCurrentGuess('')
    setGameOver(false)
    setWon(false)
    setMessage('')
  }

  const handleKeyPress = (letter) => {
    if (gameOver) return

    if (letter === 'ENTER') {
      if (currentGuess.length === 5) {
        const newGuesses = [...guesses, currentGuess]
        setGuesses(newGuesses)
        setCurrentGuess('')

        if (currentGuess === targetWord) {
          setGameOver(true)
          setWon(true)
          setMessage('PARABENS! VOCE ACERTOU!')
        } else if (newGuesses.length >= 6) {
          setGameOver(true)
          setMessage(`GAME OVER! A PALAVRA ERA: ${targetWord}`)
        }
      } else {
        setMessage('A PALAVRA PRECISA TER 5 LETRAS')
        setTimeout(() => setMessage(''), 2000)
      }
    } else if (letter === 'BACKSPACE') {
      setCurrentGuess(currentGuess.slice(0, -1))
    } else if (currentGuess.length < 5) {
      setCurrentGuess(currentGuess + letter)
    }
  }

  return (
    <div className={`app ${gameMode === 'aprendiz' ? 'aprendiz-mode' : ''}`}>
      <header className="header">
        <LibrasTitle />
        <div className="header-controls">
          <ModeSelector currentMode={gameMode} onModeChange={setGameMode} />
          <button className="visual-button-small" onClick={() => setShowVisualInstructions(true)} title="Instruções em LIBRAS">
            🎬
          </button>
          <button className="info-button-small" onClick={() => setShowInstructions(true)} title="Instruções">
            ❓
          </button>
          <button className="reset-button-small" onClick={resetGame} title="𝐑𝐄𝐈𝐍𝐈𝐂𝐈𝐀𝐑">
            🔄
          </button>
        </div>
      </header>

      {message && <div className="message"><LibrasMessage text={message} mode={gameMode} /></div>}

      <WordleGrid 
        guesses={guesses} 
        currentGuess={currentGuess} 
        targetWord={targetWord}
        gameMode={gameMode}
      />

      <LibrasKeyboard 
        onKeyPress={handleKeyPress}
        guesses={guesses}
        targetWord={targetWord}
        gameMode={gameMode}
      />

      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} gameMode={gameMode} />
      <VisualInstructions isOpen={showVisualInstructions} onClose={() => setShowVisualInstructions(false)} gameMode={gameMode} />
    </div>
  )
}

export default App
