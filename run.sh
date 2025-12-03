#!/bin/bash

# Hangman Game Startup Script

echo "Starting Hangman Game - Terminal Edition..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Virtual environment not found. Creating one..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies if needed
if ! python -c "import flask" 2>/dev/null; then
    echo "Installing Flask..."
    pip install -q -r requirements.txt
fi

echo "Starting Flask server..."
echo "Open your browser to: http://localhost:5000"
echo "Press CTRL+C to stop the server"
echo ""

# Run the Flask app
python app.py
