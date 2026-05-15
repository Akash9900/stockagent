import random
import urllib.request
import urllib.parse
import json
from config import NEWS_API_KEY

# --- Interest Rate Events ---
INTEREST_RATE_EVENTS = [
    {"headline": "Fed raises interest rates by 0.25%", "rate_change": +0.25, "market_impact": "bearish"},
    {"headline": "Fed raises interest rates by 0.50%", "rate_change": +0.50, "market_impact": "very bearish"},
    {"headline": "Fed cuts interest rates by 0.25%",   "rate_change": -0.25, "market_impact": "bullish"},
    {"headline": "Fed cuts interest rates by 0.50%",   "rate_change": -0.50, "market_impact": "very bullish"},
    {"headline": "Fed holds interest rates steady",    "rate_change":  0.00, "market_impact": "neutral"},
]

# --- Fallback News Events (used if no API key) ---
FALLBACK_NEWS_EVENTS = [
    {"headline": "US-China trade tensions escalate with new tariffs announced", "sentiment": "bearish"},
    {"headline": "Major breakthrough in AI announced, tech sector surges",      "sentiment": "bullish"},
    {"headline": "Geopolitical conflict disrupts global oil supply",             "sentiment": "bearish"},
    {"headline": "Strong US jobs report beats expectations",                    "sentiment": "bullish"},
    {"headline": "Inflation data comes in lower than expected",                 "sentiment": "bullish"},
    {"headline": "Banking sector faces liquidity concerns",                     "sentiment": "very bearish"},
    {"headline": "Global economic growth forecasts revised upward",             "sentiment": "bullish"},
    {"headline": "Major cyberattack disrupts financial infrastructure",         "sentiment": "bearish"},
    {"headline": "Central banks worldwide coordinate to stabilize markets",     "sentiment": "bullish"},
    {"headline": "Recession fears grow as manufacturing data weakens",          "sentiment": "bearish"},
]

NEWS_QUERIES = [
    "stock market", "federal reserve", "inflation", "interest rates",
    "tech stocks", "nasdaq", "earnings", "economic growth"
]


def _score_sentiment(headline: str) -> str:
    """Simple keyword-based sentiment scoring for real headlines."""
    h = headline.lower()
    if any(w in h for w in ["surge", "soar", "record high", "breakthrough", "boom", "rally"]):
        return "very bullish"
    if any(w in h for w in ["crash", "collapse", "plunge", "crisis", "recession", "panic"]):
        return "very bearish"
    if any(w in h for w in ["rise", "gain", "grow", "beat", "strong", "recovery"]):
        return "bullish"
    if any(w in h for w in ["fall", "drop", "decline", "miss", "weak", "concern", "risk"]):
        return "bearish"
    return "neutral"


def _fetch_real_news():
    """Fetch a real financial headline from NewsAPI."""
    if not NEWS_API_KEY:
        return None
    try:
        query = random.choice(NEWS_QUERIES)
        params = urllib.parse.urlencode({
            "q": query, "language": "en",
            "sortBy": "publishedAt", "pageSize": 10,
            "apiKey": NEWS_API_KEY
        })
        url = f"https://newsapi.org/v2/everything?{params}"
        req = urllib.request.Request(url, headers={"User-Agent": "StockAgent/1.0"})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode())
        articles = [a for a in data.get("articles", [])
                    if a.get("title") and a["title"] != "[Removed]"]
        if not articles:
            return None
        article = random.choice(articles[:10])
        headline = article["title"]
        source = article.get("source", {}).get("name", "News")
        return {"headline": f"{headline} — {source}",
                "sentiment": _score_sentiment(headline), "real": True}
    except Exception as e:
        print(f"  [NewsAPI] Could not fetch: {e} — using fallback")
        return None


class EventGenerator:
    def __init__(self):
        self.current_interest_rate = 5.25
        self.using_real_news = bool(NEWS_API_KEY)
        if self.using_real_news:
            print("  📡 Real news feed: ENABLED (NewsAPI)")
        else:
            print("  📰 Real news feed: DISABLED (using built-in headlines)")
            print("     → Set NEWS_API_KEY env var to enable real headlines")

    def get_daily_events(self, interest_rate_chance: float, news_chance: float) -> dict:
        events = {"interest_rate": None, "news": None, "summary": []}

        if random.random() < interest_rate_chance:
            event = random.choice(INTEREST_RATE_EVENTS)
            self.current_interest_rate = round(self.current_interest_rate + event["rate_change"], 2)
            events["interest_rate"] = {**event, "current_rate": self.current_interest_rate}
            events["summary"].append(
                f"[RATE] {event['headline']} (Rate now: {self.current_interest_rate}%)")

        if random.random() < news_chance:
            news = _fetch_real_news() if self.using_real_news else None
            if news is None:
                news = {**random.choice(FALLBACK_NEWS_EVENTS), "real": False}
            events["news"] = news
            tag = "📡 LIVE" if news.get("real") else "NEWS"
            events["summary"].append(f"[{tag}] {news['headline']}")

        return events

    def format_for_agent(self, events: dict) -> str:
        if not events["summary"]:
            return "No major external events today."
        return "\n".join(events["summary"])
