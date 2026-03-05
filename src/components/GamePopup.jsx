function GamePopup({ status, word, onRestart }) {
  if (status === "playing") return null;

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h2>{status === "won" ? "You Won!" : "You Lost!"}</h2>
        {status === "lost" && <p>The word was: {word.toUpperCase()}</p>}
        <button onClick={onRestart}>Start New Game</button>
      </div>
    </div>
  );
}

export default GamePopup;