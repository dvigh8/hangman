#!/usr/bin/env python3

import sys
sys.path.append('/home/djosephs/Work/hangman')

from app import app

# Print all routes
for rule in app.url_map.iter_rules():
    print(f"{rule.rule} -> {rule.endpoint} [{', '.join(rule.methods)}]")