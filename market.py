import random
import copy
from config import STOCKS


class Market:
    """
    Simulates a simple stock market.
    Prices move based on buy/sell pressure and external event sentiment.
    """

    SENTIMENT_IMPACT = {
        "very bullish": +0.04,
        "bullish":      +0.02,
        "neutral":       0.00,
        "bearish":      -0.02,
        "very bearish": -0.04,
    }

    def __init__(self):
        self.prices = {ticker: data["price"] for ticker, data in STOCKS.items()}
        self.price_history = {ticker: [data["price"]] for ticker, data in STOCKS.items()}
        self.daily_trades = []  # List of all trades executed today

    def get_prices(self) -> dict:
        return copy.deepcopy(self.prices)

    def format_prices(self) -> str:
        lines = []
        for ticker, price in self.prices.items():
            name = STOCKS[ticker]["name"]
            history = self.price_history[ticker]
            change = ""
            if len(history) >= 2:
                pct = ((history[-1] - history[-2]) / history[-2]) * 100
                change = f" ({pct:+.1f}% from yesterday)"
            lines.append(f"  {ticker} ({name}): ${price:.2f}{change}")
        return "\n".join(lines)

    def execute_trade(self, agent, action: str, ticker: str, shares: int) -> dict:
        """
        Execute a buy or sell trade for an agent.
        Returns a result dict with success/failure and details.
        """
        if ticker not in self.prices:
            return {"success": False, "reason": f"Unknown ticker {ticker}"}

        price = self.prices[ticker]

        if action == "buy":
            cost = price * shares
            if agent.cash < cost:
                # Buy as many as affordable
                shares = int(agent.cash // price)
                if shares == 0:
                    return {"success": False, "reason": "Insufficient cash"}
                cost = price * shares
            agent.cash -= cost
            agent.holdings[ticker] = agent.holdings.get(ticker, 0) + shares
            result = {"success": True, "action": "buy", "ticker": ticker,
                      "shares": shares, "price": price, "total": cost}

        elif action == "sell":
            owned = agent.holdings.get(ticker, 0)
            if owned == 0:
                return {"success": False, "reason": f"No shares of {ticker} to sell"}
            shares = min(shares, owned)
            proceeds = price * shares
            agent.cash += proceeds
            agent.holdings[ticker] -= shares
            if agent.holdings[ticker] == 0:
                del agent.holdings[ticker]
            result = {"success": True, "action": "sell", "ticker": ticker,
                      "shares": shares, "price": price, "total": proceeds}
        else:
            return {"success": False, "reason": "Unknown action"}

        self.daily_trades.append({**result, "agent": agent.name})
        # Small price impact from trade
        self._apply_trade_pressure(ticker, action, shares)
        return result

    def close_day(self, events: dict):
        """End of day: apply event sentiment + random noise to prices."""
        for ticker in self.prices:
            # Base random fluctuation ±1.5%
            noise = random.uniform(-0.015, 0.015)
            impact = noise

            # Apply interest rate sentiment
            if events.get("interest_rate"):
                sentiment = events["interest_rate"]["market_impact"]
                impact += self.SENTIMENT_IMPACT.get(sentiment, 0)

            # Apply news sentiment
            if events.get("news"):
                sentiment = events["news"]["sentiment"]
                impact += self.SENTIMENT_IMPACT.get(sentiment, 0)

            self.prices[ticker] = round(self.prices[ticker] * (1 + impact), 2)
            self.prices[ticker] = max(self.prices[ticker], 1.0)  # Never go below $1
            self.price_history[ticker].append(self.prices[ticker])

        # Reset daily trades
        self.daily_trades = []

    def _apply_trade_pressure(self, ticker: str, action: str, shares: int):
        """Large trades slightly move the price."""
        pressure = (shares / 1000) * 0.001  # Very small impact
        if action == "buy":
            self.prices[ticker] = round(self.prices[ticker] * (1 + pressure), 2)
        elif action == "sell":
            self.prices[ticker] = round(self.prices[ticker] * (1 - pressure), 2)

    def get_price_summary(self) -> dict:
        """Return full price history for reporting."""
        return {ticker: list(hist) for ticker, hist in self.price_history.items()}
