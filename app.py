"""
Flask web application for Hangman game.
Handles routes, session management, and game state.
"""

from flask import Flask, render_template, request, redirect, url_for, session, flash
from game_logic import HangmanGame
from hangman_art import get_hangman_art
import os

app = Flask(__name__)
app.secret_key = os.urandom(24)  # Random secret key for sessions


def init_stats():
    """Initialize statistics in session if not present."""
    if 'stats' not in session:
        session['stats'] = {
            'games_played': 0,
            'games_won': 0,
            'games_lost': 0,
            'easy_wins': 0,
            'medium_wins': 0,
            'hard_wins': 0
        }


def get_game():
    """Get current game from session or create a new one."""
    if 'game' not in session:
        session['game'] = HangmanGame(difficulty='medium').to_dict()
    return HangmanGame.from_dict(session['game'])


def save_game(game):
    """Save game state to session."""
    session['game'] = game.to_dict()
    session.modified = True


@app.route('/')
def index():
    """Main game page."""
    init_stats()
    game = get_game()
    state = game.get_state()
    
    return render_template(
        'index.html',
        hangman_art=get_hangman_art(state['wrong_guesses']),
        state=state,
        stats=session['stats'],
        alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    )


@app.route('/guess', methods=['POST'])
def guess():
    """Process a letter guess."""
    letter = request.form.get('letter', '').upper()
    
    game = get_game()
    result = game.guess_letter(letter)
    
    # Handle errors
    if 'error' in result:
        flash(result['error'], 'error')
    else:
        # Update stats if game ended
        if result['game_over']:
            if result['won']:
                session['stats']['games_won'] += 1
                session['stats'][f"{game.difficulty}_wins"] += 1
                flash(f'You Won! The word was: {game.word}', 'success')
            else:
                session['stats']['games_lost'] += 1
                flash(f'Game Over! The word was: {game.word}', 'error')
            session['stats']['games_played'] += 1
            session.modified = True
    
    save_game(game)
    return redirect(url_for('index'))


@app.route('/new_game', methods=['POST'])
def new_game():
    """Start a new game with selected difficulty."""
    difficulty = request.form.get('difficulty', 'medium')
    session['game'] = HangmanGame(difficulty=difficulty).to_dict()
    session.modified = True
    flash(f'New {difficulty.capitalize()} game started!', 'info')
    return redirect(url_for('index'))


@app.route('/reset_stats', methods=['POST'])
def reset_stats():
    """Reset session statistics."""
    session['stats'] = {
        'games_played': 0,
        'games_won': 0,
        'games_lost': 0,
        'easy_wins': 0,
        'medium_wins': 0,
        'hard_wins': 0
    }
    session.modified = True
    flash('Statistics reset!', 'info')
    return redirect(url_for('index'))


if __name__ == '__main__':
    app.run(debug=True, port=5001, use_reloader=False)
