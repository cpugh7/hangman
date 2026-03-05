const stages = [
  "/noose.png",
  "/upperbody.png",
  "/1arm.png",
  "/botharms.png",
  "/upperandlowerbody.png",
  "/Dead.png"
];

function HangmanImage({ wrongCount }) {
  return (
    <div className="hangman-image-box">
      <img src={stages[wrongCount]} alt="hangman stage" className="hangman-image" />
    </div>
  );
}

export default HangmanImage;