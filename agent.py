import json
import random
import anthropic
from config import ANTHROPIC_API_KEY, MODEL, STOCKS, STARTING_CASH_MIN, STARTING_CASH_MAX


class InvestorAgent:
    """
    An AI-powered investor agent backed by Claude.
    Each agent has a unique personality and makes decisions via LLM prompts.
    """

    def __init__(self, agent_id: int, personality: str):
        self.id = agent_id
        self.name = f"Agent-{agent_id}"
        self.personality = personality
        self.cash = random.randint(STARTING_CASH_MIN, STARTING_CASH_MAX)
        self.holdings = {}           # {ticker: shares}
        self.loan = 0.0              # Outstanding loan amount
        self.trade_history = []      # Log of all trades
        self.client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

    def net_worth(self, prices: dict) -> float:
        stock_value = sum(prices.get(t, 0) * s for t, s in self.holdings.items())
        return round(self.cash + stock_value - self.loan, 2)

    def holdings_summary(self, prices: dict) -> str:
        if not self.holdings:
            return "No stock holdings."
        lines = []
        for ticker, shares in self.holdings.items():
            value = prices.get(ticker, 0) * shares
            lines.append(f"  {ticker}: {shares} shares (≈${value:.2f})")
        return "\n".join(lines)

    def decide(self, market_prices: dict, events_text: str, bbs_posts: str, day: int) -> dict:
        """
        Ask Claude to make a trading decision based on current market state.
        Returns a structured decision dict.
        """
        stocks_info = "\n".join(
            f"  {t}: ${p:.2f}" for t, p in market_prices.items()
        )

        prompt = f"""You are {self.name}, a {self.personality} stock investor on Day {day} of trading.

YOUR FINANCIAL STATE:
  Cash available: ${self.cash:.2f}
  Outstanding loan: ${self.loan:.2f}
  Holdings:
{self.holdings_summary(market_prices)}
  Net worth: ${self.net_worth(market_prices):.2f}

TODAY'S STOCK PRICES:
{stocks_info}

EXTERNAL EVENTS TODAY:
{events_text}

INVESTOR FORUM (BBS) - Recent posts from other investors:
{bbs_posts}

PERSONALITY GUIDE:
- Conservative: Prefers low risk, small positions, avoids loans
- Aggressive: Takes large positions, uses loans, chases momentum
- Balanced: Mix of safe and growth plays
- Growth-Oriented: Focuses on high-growth stocks, medium risk

YOUR TASK:
Based on your {self.personality} personality, the market conditions, external events, and forum tips, decide what to do today.

Respond ONLY with a valid JSON object in this exact format:
{{
  "action": "buy" | "sell" | "hold",
  "ticker": "AAPL" | "TSLA" | "NVDA" | null,
  "shares": <integer, 0 if hold>,
  "take_loan": <true | false>,
  "loan_amount": <float, 0 if no loan>,
  "reasoning": "<1-2 sentence explanation of your decision>",
  "bbs_tip": "<short tip to post on the investor forum, max 20 words>"
}}

Rules:
- If action is "hold", set ticker to null and shares to 0
- Only buy/sell stocks listed above
- Do not spend more cash than you have
- Only sell stocks you own
- Keep reasoning brief"""

        try:
            response = self.client.messages.create(
                model=MODEL,
                max_tokens=400,
                messages=[{"role": "user", "content": prompt}]
            )
            raw = response.content[0].text.strip()

            # Strip markdown code blocks if present
            if "```" in raw:
                raw = raw.split("```")[1]
                if raw.startswith("json"):
                    raw = raw[4:]
                raw = raw.strip()

            # Extract JSON object if extra text surrounds it
            start = raw.find("{")
            end = raw.rfind("}") + 1
            if start != -1 and end > start:
                raw = raw[start:end]

            decision = json.loads(raw)
            return self._validate_decision(decision)

        except Exception as e:
            print(f"  [{self.name}] API/parse error: {e} — defaulting to hold")
            return self._default_hold()

    def _validate_decision(self, d: dict) -> dict:
        """Ensure decision has all required fields with safe defaults."""
        return {
            "action":      d.get("action", "hold"),
            "ticker":      d.get("ticker", None),
            "shares":      max(0, int(d.get("shares", 0))),
            "take_loan":   bool(d.get("take_loan", False)),
            "loan_amount": max(0.0, float(d.get("loan_amount", 0))),
            "reasoning":   d.get("reasoning", "No reasoning provided."),
            "bbs_tip":     d.get("bbs_tip", "Watching the market carefully."),
        }

    def _default_hold(self) -> dict:
        return {
            "action": "hold", "ticker": None, "shares": 0,
            "take_loan": False, "loan_amount": 0,
            "reasoning": "Error in decision-making, holding position.",
            "bbs_tip": "Staying cautious today."
        }

    def chat(self, user_message: str, market_prices: dict, chat_history: list) -> str:
        """Have a multi-turn conversation with the agent."""
        system_prompt = f"""You are {self.name}, a {self.personality} stock investor in an active simulation.

YOUR CURRENT STATE:
  Cash: ${self.cash:.2f}
  Holdings: {self.holdings_summary(market_prices)}
  Net worth: ${self.net_worth(market_prices):.2f}
  Loan outstanding: ${self.loan:.2f}

Stay in character as a {self.personality} investor at all times.
Be conversational, opinionated, and brief (2-4 sentences max).
Reference your actual holdings and cash when relevant."""

        # Build messages from history + new message
        messages = chat_history + [{"role": "user", "content": user_message}]

        try:
            response = self.client.messages.create(
                model=MODEL,
                max_tokens=200,
                system=system_prompt,
                messages=messages
            )
            return response.content[0].text.strip()
        except Exception as e:
            return f"[Error: {e}]"

    def apply_loan(self, amount: float):
        """Agent takes out a loan."""
        self.cash += amount
        self.loan += amount

    def apply_daily_loan_interest(self, rate: float = 0.001):
        """Daily interest on outstanding loans (0.1% per day)."""
        if self.loan > 0:
            self.loan = round(self.loan * (1 + rate), 2)