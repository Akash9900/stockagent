# ============================================================
# StockAgent Configuration
# ============================================================
# Set your Anthropic API key here or via environment variable:
#   export ANTHROPIC_API_KEY=sk-ant-...
# ============================================================

import os

# --- API ---
ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "YOUR_API_KEY_HERE")
MODEL = "claude-haiku-4-5-20251001"  # Haiku = cheapest, fast, great for students

# --- Simulation ---
NUM_AGENTS = 5
NUM_DAYS = 10           # Simulated trading days
STARTING_CASH_MIN = 5000
STARTING_CASH_MAX = 20000

# --- Stocks being traded ---
STOCKS = {
    "AAPL": {"name": "Apple Inc.", "price": 175.0},
    "TSLA": {"name": "Tesla Inc.", "price": 250.0},
    "NVDA": {"name": "NVIDIA Corp.", "price": 480.0},
}

# --- Agent personalities ---
PERSONALITIES = ["Conservative", "Aggressive", "Balanced", "Growth-Oriented"]

# --- External events probability per day ---
INTEREST_RATE_EVENT_CHANCE = 0.3   # 30% chance each day
NEWS_EVENT_CHANCE = 0.4            # 40% chance each day

# --- News API (real headlines) ---
# Get a free key at https://newsapi.org
# If left empty, simulation falls back to built-in fake headlines
NEWS_API_KEY = os.environ.get("NEWS_API_KEY", "")
