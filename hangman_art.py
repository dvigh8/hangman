"""
ASCII art stages for the hangman game.
7 stages total: 0 (empty gallows) through 6 (complete with X X eyes and screaming mouth).
"""

HANGMAN_STAGES = [
    # Stage 0: Empty gallows
    """
   +-------+
   |       |
   |        
   |        
   |        
   |        
   |        
   |        
   |        
   |        
   |        
===========
    """,
    
    # Stage 1: Head
    """
   +-------+
   |       |
   |   .---.
   |/     \\
   | |     |
   |   \\___/
   |        
   |        
   |        
   |        
===========
    """,
    
    # Stage 2: Body
    """
     +-------+
     |       |
     |     .---.
     |    /     \\
     |    |     |
     |     \\___/
     |       |
     |       |
     |        
     |        
  ===========
    """,
    
    # Stage 3: Left Arm
    """
     +-------+
     |       |
     |     .---.
     |    /     \\
     |    |     |
     |     \\___/
     |      /|
     |     / |
     |
     |
  ===========
    """,
    
    # Stage 4: Right Arm
    """
     +-------+
     |       |
     |     .---.
     |    /     \\
     |    |     |
     |     \\___/
     |      /|\\
     |     / | \\
     |
     |
  ===========
    """,
    
    # Stage 5: Left Leg
    """
     +-------+
     |       |
     |     .---.
     |    /     \\
     |    |     |
     |     \\___/
     |      /|\\
     |     / | \\
     |      /
     |     /
  ===========
    """,
    
    # Stage 6: Complete + X X EYES + SCREAMING MOUTH (DEAD)
    """
     +-------+
     |       |
     |     .---.
     |    /     \\
     |    | X X |
     |     \\ O /
     |      /|\\
     |     / | \\
     |      / \\
     |     /   \\
  ===========
    """
]


def get_hangman_art(wrong_count):
    """
    Returns the appropriate ASCII art for the current number of wrong guesses.
    
    Args:
        wrong_count (int): Number of wrong guesses (0-6)
    
    Returns:
        str: ASCII art string for the hangman stage
    """
    return HANGMAN_STAGES[min(wrong_count, 6)]
