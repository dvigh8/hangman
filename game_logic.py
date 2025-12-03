"""
Core game logic for Hangman.
Manages game state, validates guesses, and determines win/lose conditions.
"""

from word_list import get_random_word


class HangmanGame:
    """
    Hangman game engine that manages the game state and logic.
    """
    MAX_WRONG = 6  # 6 body parts (head, body, left arm, right arm, left leg, right leg)
    
    def __init__(self, difficulty='medium', word=None):
        """
        Initialize a new hangman game.
        
        Args:
            difficulty (str): 'easy', 'medium', or 'hard'
            word (str, optional): Specific word to use (for testing or loading saved games)
        """
        self.difficulty = difficulty
        self.word = word if word else get_random_word(difficulty)
        self.word = self.word.upper()  # Always store in uppercase
        self.guessed_letters = set()
        self.wrong_guesses = 0
        self.game_over = False
        self.won = False
    
    def guess_letter(self, letter):
        """
        Process a letter guess and update game state.
        
        Args:
            letter (str): Single letter to guess
        
        Returns:
            dict: Result dictionary with keys:
                - 'error' (str): Error message if invalid guess
                - 'correct' (bool): Whether the guess was correct
                - 'game_over' (bool): Whether the game has ended
                - 'won' (bool): Whether the player won
        """
        letter = letter.upper()
        
        # Validation
        if letter in self.guessed_letters:
            return {'error': 'Already guessed that letter!'}
        
        if not letter.isalpha() or len(letter) != 1:
            return {'error': 'Please enter a single letter!'}
        
        # Add to guessed letters
        self.guessed_letters.add(letter)
        
        # Check if correct
        if letter in self.word:
            # Check win condition
            if self.is_word_complete():
                self.game_over = True
                self.won = True
            return {'correct': True, 'game_over': self.game_over, 'won': True}
        else:
            # Wrong guess
            self.wrong_guesses += 1
            if self.wrong_guesses >= self.MAX_WRONG:
                self.game_over = True
                self.won = False
            return {'correct': False, 'game_over': self.game_over, 'won': False}
    
    def is_word_complete(self):
        """
        Check if all letters in the word have been guessed.
        
        Returns:
            bool: True if word is complete, False otherwise
        """
        return all(letter in self.guessed_letters for letter in self.word)
    
    def get_display_word(self):
        """
        Returns the word with blanks for unguessed letters.
        
        Returns:
            str: Display string like "P _ T H O N"
        """
        return ' '.join(
            letter if letter in self.guessed_letters else '_'
            for letter in self.word
        )
    
    def get_state(self):
        """
        Returns the complete game state as a dictionary.
        
        Returns:
            dict: Complete game state information
        """
        return {
            'word': self.word,
            'display_word': self.get_display_word(),
            'guessed_letters': sorted(list(self.guessed_letters)),
            'wrong_guesses': self.wrong_guesses,
            'lives_remaining': self.MAX_WRONG - self.wrong_guesses,
            'game_over': self.game_over,
            'won': self.won,
            'difficulty': self.difficulty
        }
    
    def to_dict(self):
        """
        Serialize game state for session storage.
        
        Returns:
            dict: Serializable game state
        """
        return {
            'word': self.word,
            'guessed_letters': list(self.guessed_letters),
            'wrong_guesses': self.wrong_guesses,
            'game_over': self.game_over,
            'won': self.won,
            'difficulty': self.difficulty
        }
    
    @classmethod
    def from_dict(cls, data):
        """
        Deserialize game state from session storage.
        
        Args:
            data (dict): Serialized game state
        
        Returns:
            HangmanGame: Restored game instance
        """
        game = cls(difficulty=data['difficulty'], word=data['word'])
        game.guessed_letters = set(data['guessed_letters'])
        game.wrong_guesses = data['wrong_guesses']
        game.game_over = data['game_over']
        game.won = data['won']
        return game
