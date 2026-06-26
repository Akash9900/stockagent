# StockAgent 🤖📈

A multi-agent AI stock trading simulation powered by Claude.
Inspired by the research paper "When AI Meets Finance (StockAgent)" (arXiv:2407.18957).

## What It Does
- Simulates 5 AI investor agents, each powered by Claude
- Each agent has a unique personality: Conservative, Aggressive, Balanced, or Growth-Oriented
- Agents react to real-world-style events: interest rate changes and global news
- Agents share tips on a Bulletin Board System (BBS) and learn from each other
- At the end, see who made the most money!

## Setup (5 minutes)

### 1. Get an Anthropic API Key
Go to https://console.anthropic.com and create an API key.

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Set your API key
```bash
export ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### 4. Run the simulation
```bash
python main.py
```

## Project Structure
```
stockagent/
├── main.py          # Entry point — run this
├── simulation.py    # Orchestrates the full simulation
├── agent.py         # AI investor logic (calls Claude)
├── market.py        # Stock price engine
├── bbs.py           # Bulletin board (agents share tips)
├── events.py        # Interest rate + news event generator
├── config.py        # Settings (agents, days, stocks, API key)
├── requirements.txt
└── web/             # Interactive demo website (Next.js)
```

## Interactive Website

Explore StockAgent without running Python:

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to step through a live demo — watch agents trade, see market events, read forum tips, and compare net worths.

## Customization

Edit `config.py` to change:
- `NUM_AGENTS` — number of investors (default: 5)
- `NUM_DAYS` — trading days to simulate (default: 10)
- `STOCKS` — which stocks to trade
- `MODEL` — switch to a different Claude model

## Cost Estimate
With default settings (5 agents × 10 days = 50 API calls using claude-haiku):
- Approximately **$0.01–0.05 total** — very cheap!
