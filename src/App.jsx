import { useEffect, useState } from "react";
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

  const [playerName, setPlayerName] = useState("");
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [statsUpdated, setStatsUpdated] = useState(false);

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

  async function handleLogin() {
    const cleanName = playerName.trim().toLowerCase();
    if (!cleanName) return;

    const localPlayer = {
      name: cleanName,
      wins: 0,
      losses: 0,
      winningPercentage: 0,
    };

    setCurrentPlayer(localPlayer);
    setLoggedIn(true);

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: cleanName }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentPlayer({
          name: data.name,
          wins: Number(data.wins) || 0,
          losses: Number(data.losses) || 0,
          winningPercentage: Number(data.winningPercentage) || 0,
        });
      }
    } catch (error) {
      console.log("Login save error:", error);
    }
  }

  function handleLetterClick(letter) {
    if (!loggedIn) return;
    if (guessedLetters.includes(letter) || status !== "playing") return;

    const updatedGuesses = [...guessedLetters, letter];
    setGuessedLetters(updatedGuesses);

    if (!chosenWord.includes(letter)) {
      setWrongCount((prev) => prev + 1);
    }
  }

  async function updatePlayerStats(gameStatus) {
    if (!currentPlayer) return;

    let updatedPlayer = {
      ...currentPlayer,
      wins: Number(currentPlayer.wins) || 0,
      losses: Number(currentPlayer.losses) || 0,
    };

    if (gameStatus === "won") {
      updatedPlayer.wins = updatedPlayer.wins + 1;
    }

    if (gameStatus === "lost") {
      updatedPlayer.losses = updatedPlayer.losses + 1;
    }

    const totalGames = updatedPlayer.wins + updatedPlayer.losses;
    updatedPlayer.winningPercentage =
      totalGames === 0 ? 0 : Math.round((updatedPlayer.wins / totalGames) * 100);

    setCurrentPlayer(updatedPlayer);

    try {
      await fetch(`http://localhost:5000/players/${updatedPlayer.name}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          wins: updatedPlayer.wins,
          losses: updatedPlayer.losses,
        }),
      });
    } catch (error) {
      console.log("Update stats error:", error);
    }
  }

  useEffect(() => {
    if ((status === "won" || status === "lost") && currentPlayer && !statsUpdated) {
      updatePlayerStats(status);
      setStatsUpdated(true);
    }
  }, [status, currentPlayer, statsUpdated]);

  function restartGame() {
    setChosenWord(getRandomWord());
    setGuessedLetters([]);
    setWrongCount(0);
    setStatsUpdated(false);
  }

  return (
    <div className="app">
      <h1>Hangman</h1>
      <p className="subtitle">Morehouse Edition</p>

      {!loggedIn ? (
        <div className="login-box">
          <h3>Enter your name before playing</h3>
          <input
            type="text"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
          />
          <button onClick={handleLogin}>Start Game</button>
        </div>
      ) : (
        <div className="player-box">
          <h3>Player: {currentPlayer?.name}</h3>
          <p>Wins: {currentPlayer?.wins ?? 0}</p>
          <p>Losses: {currentPlayer?.losses ?? 0}</p>
          <p>Winning Percentage: {currentPlayer?.winningPercentage ?? 0}%</p>
        </div>
      )}

      {loggedIn && (
        <>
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
        </>
      )}
    </div>
  );
}

export default App;