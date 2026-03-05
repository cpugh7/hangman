function UsedLetters({ guessedLetters }) {
  return (
    <div className="used-letters-box">
      <h3>Letters Used</h3>
      <p>
        {guessedLetters.length > 0
          ? guessedLetters.map((letter) => letter.toUpperCase()).join(", ")
          : "None yet"}
      </p>
    </div>
  );
}

export default UsedLetters;