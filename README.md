# Hangman Game - Terminal Edition

A classic Hangman game built with Flask, featuring a retro terminal aesthetic with bright green text on black background.

## Features

- **Classic Terminal Theme:** Bright green on black with CRT-style glow effects
- **3 Difficulty Levels:** Easy (4-6 letters), Medium (7-9 letters), Hard (10+ letters)
- **Large ASCII Art:** Realistic hangman with X X eyes when you lose
- **Interactive Alphabet:** Clickable letter buttons with color coding
- **Session Statistics:** Track wins, losses, and win rate during your session
- **Server-Side Rendering:** All game logic handled on the Flask backend

## Installation

1. Create a virtual environment:
```bash
python3 -m venv venv
```

2. Activate the virtual environment:
```bash
source venv/bin/activate  # On macOS/Linux
# or
venv\Scripts\activate  # On Windows
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Application

1. Make sure your virtual environment is activated
2. Run the Flask app:
```bash
python app.py
```

3. Open your browser and navigate to:
```
http://localhost:5001
```

**Note:** Port 5001 is used because macOS uses port 5000 for AirPlay Receiver by default.

## How to Play

1. Select a difficulty level (Easy, Medium, or Hard)
2. Click on letters in the alphabet grid to guess
3. Correct guesses reveal letters in the word
4. Wrong guesses add body parts to the hangman
5. You have 6 lives (6 wrong guesses allowed)
6. Win by guessing all letters before the hangman is complete
7. Lose and see the X X eyes appear on the hangman!

## Game Rules

- **Lives:** 6 (head, body, left arm, right arm, left leg, right leg)
- **Win Condition:** Guess all letters in the word
- **Lose Condition:** 6 wrong guesses (complete hangman with X X eyes)
- **Difficulty:**
  - Easy: 50 words, 4-6 letters
  - Medium: 50 words, 7-9 letters
  - Hard: 50 words, 10+ letters

## Project Structure

```
hangman/
├── app.py                 # Flask application with routes
├── game_logic.py          # HangmanGame class (core game logic)
├── word_list.py           # Word database (50 words per difficulty)
├── hangman_art.py         # ASCII art stages (7 stages)
├── templates/
│   └── index.html         # Main game page
├── static/
│   └── style.css          # Terminal theme styling
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## Technologies Used

- **Backend:** Flask 3.0.0 (Python)
- **Frontend:** Jinja2 templates, HTML5, CSS3
- **Session Management:** Flask built-in sessions (no database required)
- **Styling:** Pure CSS with terminal aesthetic

## Features Breakdown

### Visual
- Pure black background (#000000)
- Bright terminal green text (#00ff00)
- Green glow effects on text and borders
- ASCII art hangman with 7 stages
- Monospace Courier font throughout

### Gameplay
- Clickable alphabet buttons (greyed out when used)
- Color coding: Green = correct, Red = wrong
- Real-time session statistics
- Flash messages for feedback
- Responsive design for mobile

### Session Stats
- Games played
- Games won/lost
- Win rate percentage
- Wins per difficulty level

## Development

To modify the game:

- **Add words:** Edit `word_list.py`
- **Change ASCII art:** Edit `hangman_art.py`
- **Adjust game logic:** Edit `game_logic.py`
- **Modify routes:** Edit `app.py`
- **Update styling:** Edit `static/style.css`
- **Change UI layout:** Edit `templates/index.html`

## Credits

Built with Flask and love for classic terminal aesthetics.

Enjoy playing Hangman! 🎮
