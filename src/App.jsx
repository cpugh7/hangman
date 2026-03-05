import { useState } from "react";
import "./App.css";
import { words } from "./data/words";
import HangmanImage from "./components/HangmanImage";
import WordDisplay from "./components/WordDisplay";
import Keyboard from "./components/Keyboard";
import UsedLetters from "./components/UsedLetters";
import GamePopup from "./components/GamePopup";

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {
  const [chosenWord, setChosenWord] = useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongCount, setWrongCount] = useState(0);

  const maxWrong = 5;

  const correctLetters = chosenWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  let status = "playing";

  if (correctLetters) {
    status = "won";
  } else if (wrongCount >= maxWrong) {
    status = "lost";
  }

  function handleLetterClick(letter) {
    if (guessedLetters.includes(letter) || status !== "playing") return;

    setGuessedLetters([...guessedLetters, letter]);

    if (!chosenWord.includes(letter)) {
      setWrongCount(wrongCount + 1);
    }
  }

  function restartGame() {
    setChosenWord(getRandomWord());
    setGuessedLetters([]);
    setWrongCount(0);
  }

  return (
    <div className="app">
      <h1>Hangman</h1>
      <p className="subtitle">Morehouse Edition</p>

      <div className="top-section">
        <HangmanImage wrongCount={wrongCount} />
        <UsedLetters guessedLetters={guessedLetters} />
      </div>

      <WordDisplay
        word={chosenWord}
        guessedLetters={guessedLetters}
        showWord={status === "lost"}
      />

      <p className="lives-text">Lives Left: {maxWrong - wrongCount}</p>

      <Keyboard
        guessedLetters={guessedLetters}
        onLetterClick={handleLetterClick}
        gameOver={status !== "playing"}
      />

      <button className="new-game-btn" onClick={restartGame}>
        New Game
      </button>

      <GamePopup status={status} word={chosenWord} onRestart={restartGame} />
    </div>
  );
}

export default App;