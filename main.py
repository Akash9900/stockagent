"""
StockAgent - LLM-powered Multi-Agent Stock Trading Simulation
=============================================================
Inspired by: "When AI Meets Finance (StockAgent)" (arXiv:2407.18957)

Usage:
    # Set your API key first:
    export ANTHROPIC_API_KEY=sk-ant-...

    # Then run:
    python main.py
"""

from config import ANTHROPIC_API_KEY
from simulation import Simulation


def main():
    if ANTHROPIC_API_KEY == "YOUR_API_KEY_HERE":
        print("\n❌ ERROR: Please set your Anthropic API key!")
        print("   Option 1 (recommended): export ANTHROPIC_API_KEY=sk-ant-...")
        print("   Option 2: Edit config.py and replace YOUR_API_KEY_HERE\n")
        return

    sim = Simulation()
    sim.run()


if __name__ == "__main__":
    main()
