# Hangman Game - Terminal Edition

A classic Hangman game built with Flask, featuring a retro terminal aesthetic with bright green text on black background and SVG-based hangman graphics.

## Features

- **Classic Terminal Theme:** Bright green on black with CRT-style glow effects
- **3 Difficulty Levels:** Easy (4-6 letters), Medium (7-9 letters), Hard (10+ letters)
- **SVG Graphics:** Scalable, detailed hangman figure with smooth rendering
- **Interactive Alphabet:** Clickable letter buttons with color coding
- **Session Statistics:** Track wins, losses, and win rate during your session
- **Server-Side Rendering:** All game logic handled on the Flask backend
- **Responsive Design:** Works great on desktop and mobile devices

## Quick Start

### Prerequisites

- Python 3.8 or higher
- [uv](https://github.com/astral-sh/uv) package manager (recommended) or pip

### Installation with uv (Recommended)

1. Install uv if you haven't already:
```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows
powershell -c "irm https://astral.sh/uv/install.ps1 | iex"

# Or with pip
pip install uv
```

2. Clone the repository:
```bash
git clone <your-repo-url>
cd hangman
```

3. Create a virtual environment and install dependencies:
```bash
uv venv
source .venv/bin/activate  # On macOS/Linux
# or
.venv\Scripts\activate  # On Windows

uv pip install -r requirements.txt
```

### Installation with pip

1. Clone the repository:
```bash
git clone <your-repo-url>
cd hangman
```

2. Create a virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
# or
venv\Scripts\activate  # On Windows
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running Locally

### Development Server

1. Make sure your virtual environment is activated
2. Run the Flask development server:
```bash
python app.py
```

3. Open your browser and navigate to:
```
http://localhost:5001
```

**Note:** Port 5001 is used because macOS uses port 5000 for AirPlay Receiver by default.

### Using the run script

Alternatively, use the provided shell script:
```bash
chmod +x run.sh
./run.sh
```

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

## Production Deployment

This guide covers deploying the Hangman game to a production server using **Gunicorn** as the WSGI server, **Nginx** as a reverse proxy, and **Let's Encrypt** for SSL/TLS certificates.

### Prerequisites

- Ubuntu/Debian server (or similar Linux distribution)
- Domain name pointing to your server's IP address
- Root or sudo access
- Python 3.8+ installed

### Step 1: Server Setup

1. Update your system:
```bash
sudo apt update && sudo apt upgrade -y
```

2. Install required system packages:
```bash
sudo apt install python3-pip python3-venv nginx certbot python3-certbot-nginx -y
```

3. Install uv (recommended):
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
source $HOME/.cargo/env
```

### Step 2: Application Setup

1. Create a user for the application (recommended):
```bash
sudo useradd -m -s /bin/bash hangman
sudo su - hangman
```

2. Clone your repository:
```bash
cd /home/hangman
git clone <your-repo-url> hangman
cd hangman
```

3. Set up virtual environment and install dependencies with uv:
```bash
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt
uv pip install gunicorn
```

Or with pip:
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install gunicorn
```

4. Test that Gunicorn works:
```bash
gunicorn --bind 0.0.0.0:8000 app:app
```
Press `Ctrl+C` to stop after verifying it works.

### Step 3: Create Systemd Service

1. Exit back to your sudo user:
```bash
exit
```

2. Create a systemd service file:
```bash
sudo nano /etc/systemd/system/hangman.service
```

3. Add the following content (adjust paths if needed):
```ini
[Unit]
Description=Hangman Flask Application
After=network.target

[Service]
User=hangman
Group=hangman
WorkingDirectory=/home/hangman/hangman
Environment="PATH=/home/hangman/hangman/.venv/bin"
ExecStart=/home/hangman/hangman/.venv/bin/gunicorn --workers 3 --bind unix:hangman.sock -m 007 app:app

[Install]
WantedBy=multi-user.target
```

**Note:** If using `venv` instead of `.venv`, update the paths accordingly.

4. Start and enable the service:
```bash
sudo systemctl start hangman
sudo systemctl enable hangman
sudo systemctl status hangman
```

### Step 4: Configure Nginx

1. Create an Nginx configuration file:
```bash
sudo nano /etc/nginx/sites-available/hangman
```

2. Add the following configuration (replace `your-domain.com` with your actual domain):
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        include proxy_params;
        proxy_pass http://unix:/home/hangman/hangman/hangman.sock;
    }

    location /static {
        alias /home/hangman/hangman/static;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    client_max_body_size 10M;
}
```

3. Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/hangman /etc/nginx/sites-enabled/
```

4. Test Nginx configuration:
```bash
sudo nginx -t
```

5. Reload Nginx:
```bash
sudo systemctl reload nginx
```

### Step 5: SSL/TLS with Let's Encrypt

1. Obtain SSL certificate:
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

2. Follow the prompts:
   - Enter your email address
   - Agree to terms of service
   - Choose whether to redirect HTTP to HTTPS (recommended: yes)

3. Certbot will automatically update your Nginx configuration and reload it.

4. Test automatic renewal:
```bash
sudo certbot renew --dry-run
```

Your site should now be accessible at `https://your-domain.com`!

### Step 6: Security Hardening (Optional but Recommended)

1. Configure firewall:
```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

2. Update app.py for production:
```bash
sudo nano /home/hangman/hangman/app.py
```

Change the last lines to:
```python
if __name__ == '__main__':
    # For production, this block won't be used
    # Gunicorn will handle the app
    app.run(debug=False)
```

3. Set a proper secret key (more secure than `os.urandom(24)`):
```bash
python3 -c 'import secrets; print(secrets.token_hex(32))'
```

Copy the output and update app.py:
```python
app.secret_key = 'your-generated-secret-key-here'
```

4. Restart the service:
```bash
sudo systemctl restart hangman
```

### Maintenance Commands

**View logs:**
```bash
# Application logs
sudo journalctl -u hangman -f

# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log
```

**Restart services:**
```bash
sudo systemctl restart hangman
sudo systemctl restart nginx
```

**Update application:**
```bash
sudo su - hangman
cd /home/hangman/hangman
git pull
source .venv/bin/activate
uv pip install -r requirements.txt  # or pip install -r requirements.txt
exit
sudo systemctl restart hangman
```

**Check service status:**
```bash
sudo systemctl status hangman
sudo systemctl status nginx
```

### Troubleshooting

**Application won't start:**
- Check logs: `sudo journalctl -u hangman -n 50`
- Verify socket file exists: `ls -l /home/hangman/hangman/hangman.sock`
- Check permissions: `sudo chown hangman:hangman /home/hangman/hangman -R`

**502 Bad Gateway:**
- Ensure hangman service is running: `sudo systemctl status hangman`
- Check socket permissions in systemd service file
- Verify Nginx user can access socket file

**Certificate renewal fails:**
- Check Certbot logs: `sudo journalctl -u certbot -n 50`
- Ensure ports 80 and 443 are accessible
- Verify domain DNS is correctly configured

## Environment Variables (Optional)

For better security and configuration management, you can use environment variables:

1. Create a `.env` file:
```bash
SECRET_KEY=your-secret-key-here
FLASK_ENV=production
PORT=5001
```

2. Update app.py to use environment variables:
```python
from dotenv import load_dotenv
import os

load_dotenv()

app.secret_key = os.getenv('SECRET_KEY', os.urandom(24))
```

3. Install python-dotenv:
```bash
uv pip install python-dotenv
# or
pip install python-dotenv
```

4. Update requirements.txt:
```bash
echo "python-dotenv" >> requirements.txt
```

## Credits

Built with Flask and love for classic terminal aesthetics.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

Enjoy playing Hangman! 🎮
