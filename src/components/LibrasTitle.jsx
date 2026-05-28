import React from 'react'
import './LibrasTitle.css'

const LibrasTitle = () => {
  const title = "Diogo Wordle Libras"
  const letters = title.toUpperCase().split('')
  
  return (
    <div className="libras-title">
      {letters.map((letter, index) => (
        <div key={index} className={`libras-title-letter ${letter === 'Ç' ? 'trembling' : ''}`}>
          <div className="libras-title-sign">{letter}</div>
        </div>
      ))}
    </div>
  )
}

export default LibrasTitle
