const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

function Keyboard({ guessedLetters, onLetterClick, gameOver }) {
  return (
    <div className="keyboard">
      {alphabet.map((letter) => (
        <button
          key={letter}
          onClick={() => onLetterClick(letter)}
          disabled={guessedLetters.includes(letter) || gameOver}
          className="key-btn"
        >
          {letter.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default Keyboard;