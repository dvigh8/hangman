# Quick Deployment Guide for terminal.testerrz.com

## Files to Upload

Upload these files to your web server:
```
hangman/
├── index.html
├── game.js
├── static/
│   └── style.css
```

## Option 1: Simple Upload via SCP

```bash
# Upload from your local machine to server
scp -r index.html game.js static/ user@terminal.testerrz.com:/var/www/hangman/
```

## Option 2: Upload via Git

```bash
# On your server
cd /var/www/
git clone <your-repo-url> hangman
cd hangman
```

## Nginx Configuration

Create `/etc/nginx/sites-available/hangman`:

```nginx
server {
    listen 80;
    server_name terminal.testerrz.com;
    
    root /var/www/hangman;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # Cache static assets
    location ~* \.(css|js)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/hangman /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## SSL with Let's Encrypt

```bash
sudo certbot --nginx -d terminal.testerrz.com
```

## That's it!

Your game will be live at: https://terminal.testerrz.com

## Testing Locally

Before deploying, test locally:
```bash
# Start a local server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

## Total Size

The entire application is only **~32KB** (uncompressed):
- index.html: 7.4KB
- game.js: 13KB
- style.css: 5.1KB

With gzip compression (enabled in nginx), it will be even smaller!
