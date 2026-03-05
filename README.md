# Hangman (Morehouse Edition)

This project is a Hangman game built using React and Vite. The game follows the paper prototype requirements and uses multiple React components. The theme of the game uses Morehouse-related words.

The player guesses letters to reveal the hidden word before running out of lives.

----------------------------------------

Features

- Displays hangman image stages as the player guesses incorrect letters
- Allows the user to select letters using an on-screen keyboard
- Shows letters that have already been guessed
- Includes a New Game button to reset the game
- Displays a popup message when the player wins or loses
- Uses Morehouse themed words
- Built using multiple React components
- Runs inside a Docker container

----------------------------------------

Technologies Used

React  
Vite  
JavaScript  
CSS  
Docker  

----------------------------------------

Project Structure

src
- components
  - HangmanImage.jsx
  - WordDisplay.jsx
  - Keyboard.jsx
  - UsedLetters.jsx
  - GamePopup.jsx

- data
  - words.js

- App.jsx
- App.css
- main.jsx

public
- noose.png
- upperbody.png
- 1arm.png
- botharms.png
- upperandlowerbody.png
- Dead.png

----------------------------------------

How to Run the Project Locally

1. Open a terminal.

2. Navigate to the project folder:

cd hangman

3. Install dependencies:

npm install

4. Start the development server:

npm run dev

5. Open the link shown in the terminal (usually):

http://localhost:5173

The Hangman game should now run in your browser.

----------------------------------------

How to Run the Project with Docker

Make sure Docker Desktop is installed and running before starting.

1. Navigate to the project folder:

cd hangman

2. Build the Docker image:

docker build -t hangman .

3. Run the container:

docker run -p 4173:4173 hangman

4. Open the application in your browser:

http://localhost:4173

----------------------------------------

Gameplay Instructions

1. A random word is selected from the word list.
2. The player clicks letters on the keyboard to guess the word.
3. Correct letters appear in the word.
4. Incorrect guesses add parts to the hangman image.
5. The player has 5 lives before losing the game.
6. A popup message appears when the player wins or loses.
7. The New Game button resets the game.

----------------------------------------

Author

Created as a React project demonstrating:
- React components
- state management
- basic game logic
- Docker containerization
