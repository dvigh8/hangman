/**
 * Hangman Game - Client-Side Implementation
 * Pure JavaScript game logic with localStorage persistence
 */

// ========================================
// WORD LISTS
// ========================================

const WORD_LISTS = {
    'easy': [
        'PYTHON', 'FLASK', 'CODE', 'DATA', 'FILE', 'GAME', 'HTML',
        'JAVA', 'LOOP', 'NODE', 'PAGE', 'SAVE', 'TEST', 'USER',
        'VIEW', 'WEB', 'AJAX', 'ARRAY', 'ASYNC', 'BOOT', 'CACHE',
        'CLASS', 'DEBUG', 'ERROR', 'FLOAT', 'GRAPH', 'HASH', 'INDEX',
        'JSON', 'LINK', 'MEDIA', 'NULL', 'PARSE', 'QUERY', 'ROUTE',
        'SCOPE', 'STACK', 'TABLE', 'UNION', 'VALUE', 'WIDGET', 'XPATH',
        'YIELD', 'ZERO', 'API', 'BUG', 'CSS', 'DOM', 'GIT'
    ],
    
    'medium': [
        'BACKEND', 'COMPILE', 'DATABASE', 'ENCRYPT', 'FRAMEWORK',
        'GATEWAY', 'HOSTING', 'INHERIT', 'JENKINS', 'KEYWORD',
        'LIBRARY', 'MIGRATE', 'NETWORK', 'ONCLICK', 'PACKAGE',
        'QUALITY', 'REFACTOR', 'SESSION', 'TESTING', 'UPGRADE',
        'VERSION', 'WEBHOOK', 'XAMARIN', 'ANGULAR', 'BOOLEAN',
        'CALLBACK', 'DOCKER', 'EXPRESS', 'FIREBASE', 'GITHUB',
        'HANDLER', 'INTEGER', 'JQUERY', 'LAMBDA', 'MODULE',
        'NUMERIC', 'OBJECT', 'POINTER', 'REQUEST', 'RUNTIME',
        'SERVLET', 'TEMPLATE', 'UNICODE', 'VARIABLE', 'WEBPACK',
        'XSERVER', 'CONSOLE', 'DEPLOY', 'EXPORT', 'GLOBAL'
    ],
    
    'hard': [
        'ABSTRACTION', 'BLOCKCHAIN', 'CONCURRENCY', 'DEPLOYMENT',
        'ENCAPSULATION', 'FUNCTIONAL', 'GRAPHQL', 'INHERITANCE',
        'JAVASCRIPT', 'KUBERNETES', 'MIDDLEWARE', 'NOSQL',
        'OPTIMIZATION', 'POLYMORPHISM', 'RECURSION', 'SYNCHRONOUS',
        'TYPESCRIPT', 'VIRTUALIZATION', 'AUTHENTICATION', 'CONFIGURATION',
        'DOCUMENTATION', 'ELASTICSEARCH', 'FRAMEWORKS', 'IMPLEMENTATION',
        'MICROSERVICES', 'NORMALIZATION', 'ORCHESTRATION', 'PROGRAMMING',
        'REFACTORING', 'SCALABILITY', 'TRANSACTION', 'ASYNCHRONOUS',
        'CONTAINERIZATION', 'DEPRECATION', 'INFRASTRUCTURE', 'MAINTENANCE',
        'PERFORMANCE', 'SERIALIZATION', 'TRANSFORMATION', 'BENCHMARKING',
        'COMPILATION', 'DISTRIBUTED', 'ENGINEERING', 'INTEGRATION',
        'PARALLELISM', 'REPOSITORY', 'WEBSOCKET', 'ALGORITHM',
        'ENCRYPTION', 'DEBUGGER'
    ]
};

/**
 * Get a random word from the specified difficulty level
 */
function getRandomWord(difficulty = 'medium') {
    if (!WORD_LISTS[difficulty]) {
        difficulty = 'medium';
    }
    const words = WORD_LISTS[difficulty];
    return words[Math.floor(Math.random() * words.length)];
}

// ========================================
// HANGMAN GAME CLASS
// ========================================

class HangmanGame {
    static MAX_WRONG = 6;
    
    constructor(difficulty = 'medium', word = null) {
        this.difficulty = difficulty;
        this.word = word ? word.toUpperCase() : getRandomWord(difficulty);
        this.guessedLetters = new Set();
        this.wrongGuesses = 0;
        this.gameOver = false;
        this.won = false;
    }
    
    /**
     * Process a letter guess and update game state
     */
    guessLetter(letter) {
        letter = letter.toUpperCase();
        
        // Validation
        if (this.guessedLetters.has(letter)) {
            return { error: 'Already guessed that letter!' };
        }
        
        if (!/^[A-Z]$/.test(letter)) {
            return { error: 'Please enter a single letter!' };
        }
        
        if (this.gameOver) {
            return { error: 'Game is already over!' };
        }
        
        // Add to guessed letters
        this.guessedLetters.add(letter);
        
        // Check if correct
        if (this.word.includes(letter)) {
            // Check win condition
            if (this.isWordComplete()) {
                this.gameOver = true;
                this.won = true;
            }
            return { correct: true, gameOver: this.gameOver, won: true };
        } else {
            // Wrong guess
            this.wrongGuesses++;
            if (this.wrongGuesses >= HangmanGame.MAX_WRONG) {
                this.gameOver = true;
                this.won = false;
            }
            return { correct: false, gameOver: this.gameOver, won: false };
        }
    }
    
    /**
     * Check if all letters in the word have been guessed
     */
    isWordComplete() {
        return [...this.word].every(letter => this.guessedLetters.has(letter));
    }
    
    /**
     * Returns the word with blanks for unguessed letters
     */
    getDisplayWord() {
        return [...this.word]
            .map(letter => this.guessedLetters.has(letter) ? letter : '_')
            .join(' ');
    }
    
    /**
     * Returns the complete game state
     */
    getState() {
        return {
            word: this.word,
            displayWord: this.getDisplayWord(),
            guessedLetters: Array.from(this.guessedLetters).sort(),
            wrongGuesses: this.wrongGuesses,
            livesRemaining: HangmanGame.MAX_WRONG - this.wrongGuesses,
            gameOver: this.gameOver,
            won: this.won,
            difficulty: this.difficulty
        };
    }
}

// ========================================
// STATS MANAGER
// ========================================

const STATS_KEY = 'hangman_stats';

function initStats() {
    return {
        games_played: 0,
        games_won: 0,
        games_lost: 0,
        easy_wins: 0,
        medium_wins: 0,
        hard_wins: 0
    };
}

function loadStats() {
    try {
        const stored = localStorage.getItem(STATS_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading stats:', e);
    }
    return initStats();
}

function saveStats(stats) {
    try {
        localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
        console.error('Error saving stats:', e);
    }
}

function resetStats() {
    const stats = initStats();
    saveStats(stats);
    return stats;
}

// ========================================
// GAME STATE
// ========================================

let currentGame = null;
let currentStats = null;

// ========================================
// UI RENDERING FUNCTIONS
// ========================================

/**
 * Render the complete game UI
 */
function renderGame() {
    if (!currentGame) return;
    
    const state = currentGame.getState();
    
    renderHangman(state.wrongGuesses, state.won, state.gameOver && !state.won);
    renderWordDisplay(state.displayWord);
    renderAlphabet(state.guessedLetters, state.word, state.gameOver);
    renderLives(state.livesRemaining);
    renderDifficulty(state.difficulty);
    renderStats(currentStats);
}

/**
 * Render the hangman SVG (show/hide body parts)
 */
function renderHangman(wrongGuesses, gameWon = false, gameLost = false) {
    // Show/hide noose loop (only visible when no head)
    const noose = document.getElementById('noose');
    if (noose) {
        noose.style.display = wrongGuesses === 0 ? 'block' : 'none';
    }
    
    // Show/hide body parts
    const parts = ['head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];
    parts.forEach((partId, index) => {
        const element = document.getElementById(partId);
        if (element) {
            element.style.display = (index < wrongGuesses) ? 'block' : 'none';
        }
    });
    
    // Show/hide normal face (eyes and smile)
    const faceNormal = document.getElementById('face-normal');
    if (faceNormal) {
        // Show face ONLY if:
        // - Head is visible (wrongGuesses >= 1)
        // - Game is NOT won
        // - Game is NOT lost
        const shouldShowFace = wrongGuesses >= 1 && !gameWon && !gameLost;
        faceNormal.style.display = shouldShowFace ? 'block' : 'none';
    }
    
    // Show/hide death indicators (X eyes, O mouth)
    const death = document.getElementById('death');
    if (death) {
        death.style.display = (wrongGuesses >= 6) ? 'block' : 'none';
    }
}

/**
 * Render the word display
 */
function renderWordDisplay(displayWord) {
    const element = document.getElementById('word-display');
    if (element) {
        element.textContent = displayWord;
    }
}

/**
 * Render the alphabet buttons
 */
function renderAlphabet(guessedLetters, word, gameOver) {
    const container = document.getElementById('alphabet-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (const letter of alphabet) {
        const button = document.createElement('button');
        button.textContent = letter;
        button.setAttribute('data-letter', letter);
        
        if (guessedLetters.includes(letter)) {
            // Already guessed
            if (word.includes(letter)) {
                button.className = 'letter letter-correct';
            } else {
                button.className = 'letter letter-wrong';
            }
            button.disabled = true;
        } else {
            // Available to guess
            button.className = 'letter letter-available';
            button.disabled = gameOver;
            if (!gameOver) {
                button.addEventListener('click', () => handleLetterGuess(letter));
            }
        }
        
        container.appendChild(button);
    }
}

/**
 * Render lives remaining
 */
function renderLives(livesRemaining) {
    const element = document.getElementById('lives-remaining');
    if (element) {
        element.textContent = `${livesRemaining} / 6`;
    }
}

/**
 * Render current difficulty
 */
function renderDifficulty(difficulty) {
    const element = document.getElementById('current-difficulty');
    if (element) {
        element.textContent = difficulty.toUpperCase();
    }
}

/**
 * Render statistics
 */
function renderStats(stats) {
    const element = document.getElementById('stats-display');
    if (!element || !stats) return;
    
    const winRate = stats.games_played > 0 
        ? ((stats.games_won / stats.games_played) * 100).toFixed(1)
        : '0.0';
    
    element.innerHTML = `
        <strong>SESSION STATS:</strong> 
        PLAYED: ${stats.games_played} | 
        WON: ${stats.games_won} | 
        LOST: ${stats.games_lost} | 
        WIN RATE: ${winRate}%
    `;
}

/**
 * Show a flash message
 */
function showFlashMessage(message, category = 'info', persistent = false) {
    // Remove existing flash message
    const existing = document.querySelector('.flash');
    if (existing) {
        existing.remove();
    }
    
    // Create new flash message
    const flash = document.createElement('div');
    flash.className = `flash flash-${category}`;
    flash.textContent = message;
    
    // Insert after stats bar
    const container = document.querySelector('.container');
    const stats = document.querySelector('.stats');
    if (container && stats) {
        stats.parentNode.insertBefore(flash, stats.nextSibling);
        
        // Auto-remove after 3 seconds ONLY if not persistent
        if (!persistent) {
            setTimeout(() => {
                if (flash.parentNode) {
                    flash.remove();
                }
            }, 3000);
        }
    }
}

/**
 * Remove any existing flash message
 */
function clearFlashMessage() {
    const existing = document.querySelector('.flash');
    if (existing) {
        existing.remove();
    }
}

// ========================================
// EVENT HANDLERS
// ========================================

/**
 * Handle a letter guess
 */
function handleLetterGuess(letter) {
    if (!currentGame) return;
    
    const result = currentGame.guessLetter(letter);
    
    // Handle errors
    if (result.error) {
        showFlashMessage(result.error, 'error');
        return;
    }
    
    // Update UI
    renderGame();
    
    // Handle game over
    if (result.gameOver) {
        const state = currentGame.getState();
        
        if (result.won) {
            currentStats.games_won++;
            currentStats[`${currentGame.difficulty}_wins`]++;
            showFlashMessage(`You Won! The word was: ${state.word}`, 'success', true);
        } else {
            currentStats.games_lost++;
            showFlashMessage(`Game Over! The word was: ${state.word}`, 'error', true);
        }
        
        currentStats.games_played++;
        saveStats(currentStats);
        renderStats(currentStats);
    }
}

/**
 * Handle starting a new game
 */
function handleNewGame(difficulty) {
    clearFlashMessage();  // Clear any persistent win/loss messages
    currentGame = new HangmanGame(difficulty);
    renderGame();
    showFlashMessage(`New ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} game started!`, 'info');
}

/**
 * Handle resetting statistics
 */
function handleResetStats() {
    if (confirm('Are you sure you want to reset statistics?')) {
        clearFlashMessage();  // Clear any persistent win/loss messages
        currentStats = resetStats();
        renderStats(currentStats);
        showFlashMessage('Statistics reset!', 'info');
    }
}

/**
 * Initialize event listeners
 */
function initEventListeners() {
    // Difficulty buttons
    const difficultyButtons = document.querySelectorAll('.btn-difficulty');
    difficultyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const difficulty = button.getAttribute('data-difficulty');
            handleNewGame(difficulty);
        });
    });
    
    // New game button (same difficulty)
    const newGameBtn = document.getElementById('new-game-btn');
    if (newGameBtn) {
        newGameBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentGame) {
                handleNewGame(currentGame.difficulty);
            }
        });
    }
    
    // Reset stats button
    const resetStatsBtn = document.getElementById('reset-stats-btn');
    if (resetStatsBtn) {
        resetStatsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleResetStats();
        });
    }
}

// ========================================
// INITIALIZATION
// ========================================

/**
 * Initialize the game when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hangman game initializing...');
    
    // Load stats
    currentStats = loadStats();
    
    // Start new game (medium difficulty)
    currentGame = new HangmanGame('medium');
    
    // Render initial UI
    renderGame();
    
    // Initialize event listeners
    initEventListeners();
    
    console.log('Hangman game ready!');
});
