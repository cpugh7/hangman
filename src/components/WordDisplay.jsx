function WordDisplay({ word, guessedLetters, showWord }) {
  return (
    <div className="word-display">
      {word.split("").map((letter, index) => {
        const visible = guessedLetters.includes(letter) || showWord;

        return (
          <span key={index} className="letter-box">
            {visible ? letter.toUpperCase() : ""}
          </span>
        );
      })}
    </div>
  );
}

export default WordDisplay;