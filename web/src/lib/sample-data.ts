import type { SimulationData } from "./types";

export const STOCK_NAMES = {
  AAPL: "Apple Inc.",
  TSLA: "Tesla Inc.",
  NVDA: "NVIDIA Corp.",
} as const;

export const PERSONALITY_INFO = {
  Conservative: {
    emoji: "🛡️",
    description: "Low risk, small positions, avoids loans",
    traits: ["Capital preservation", "Dividend focus", "Patience"],
  },
  Aggressive: {
    emoji: "🔥",
    description: "Large positions, uses loans, chases momentum",
    traits: ["High leverage", "Fast moves", "Bold bets"],
  },
  Balanced: {
    emoji: "⚖️",
    description: "Mix of safe and growth plays",
    traits: ["Diversified", "Moderate risk", "Flexible"],
  },
  "Growth-Oriented": {
    emoji: "🚀",
    description: "Focuses on high-growth stocks, medium risk",
    traits: ["Tech focus", "Long horizon", "Innovation"],
  },
} as const;

export const simulationData: SimulationData = {
  agents: [
    { id: 1, name: "Agent-1", personality: "Conservative", color: "#60a5fa" },
    { id: 2, name: "Agent-2", personality: "Aggressive", color: "#f87171" },
    { id: 3, name: "Agent-3", personality: "Balanced", color: "#a78bfa" },
    { id: 4, name: "Agent-4", personality: "Growth-Oriented", color: "#34d399" },
    { id: 5, name: "Agent-5", personality: "Aggressive", color: "#fb923c" },
  ],
  days: [
    {
      day: 1,
      events: [
        "[RATE] Fed holds interest rates steady (Rate now: 5.25%)",
        "[NEWS] Strong US jobs report beats expectations",
      ],
      prices: { AAPL: 175.0, TSLA: 250.0, NVDA: 480.0 },
      decisions: {
        "Agent-1": {
          action: "buy",
          ticker: "AAPL",
          shares: 10,
          reasoning:
            "Jobs data is solid but I prefer blue-chip stability. Small AAPL position.",
          bbsTip: "Stick with quality names in uncertain times.",
        },
        "Agent-2": {
          action: "buy",
          ticker: "NVDA",
          shares: 25,
          reasoning: "Jobs beat = risk-on. Loading up on NVDA before the crowd.",
          bbsTip: "NVDA is the play — AI momentum isn't slowing.",
          loan: 3000,
        },
        "Agent-3": {
          action: "buy",
          ticker: "AAPL",
          shares: 15,
          reasoning: "Balanced approach: AAPL for stability, keeping cash for dips.",
          bbsTip: "Diversify — don't put all eggs in one basket.",
        },
        "Agent-4": {
          action: "buy",
          ticker: "NVDA",
          shares: 12,
          reasoning: "Growth thesis intact. NVDA leads the AI revolution.",
          bbsTip: "Long-term growth > short-term noise.",
        },
        "Agent-5": {
          action: "buy",
          ticker: "TSLA",
          shares: 30,
          reasoning: "TSLA oversold relative to momentum. Going big.",
          bbsTip: "TSLA bounce incoming — mark my words.",
          loan: 5000,
        },
      },
      netWorths: {
        "Agent-1": 12450,
        "Agent-2": 14200,
        "Agent-3": 13100,
        "Agent-4": 12880,
        "Agent-5": 13800,
      },
      bbsPosts: [
        {
          agent: "Agent-1",
          personality: "Conservative",
          message: "Stick with quality names in uncertain times.",
        },
        {
          agent: "Agent-2",
          personality: "Aggressive",
          message: "NVDA is the play — AI momentum isn't slowing.",
        },
        {
          agent: "Agent-3",
          personality: "Balanced",
          message: "Diversify — don't put all eggs in one basket.",
        },
        {
          agent: "Agent-4",
          personality: "Growth-Oriented",
          message: "Long-term growth > short-term noise.",
        },
        {
          agent: "Agent-5",
          personality: "Aggressive",
          message: "TSLA bounce incoming — mark my words.",
        },
      ],
    },
    {
      day: 2,
      events: [
        "[NEWS] Major breakthrough in AI announced, tech sector surges",
      ],
      prices: { AAPL: 178.5, TSLA: 261.25, NVDA: 499.2 },
      decisions: {
        "Agent-1": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Tech rally is frothy. Holding my AAPL, not chasing.",
          bbsTip: "Don't FOMO into extended moves.",
        },
        "Agent-2": {
          action: "buy",
          ticker: "NVDA",
          shares: 15,
          reasoning: "AI breakthrough = NVDA to the moon. Adding more.",
          bbsTip: "This is just the beginning for AI stocks.",
        },
        "Agent-3": {
          action: "buy",
          ticker: "NVDA",
          shares: 5,
          reasoning: "Taking a small NVDA position to balance my portfolio.",
          bbsTip: "Even balanced investors need some growth exposure.",
        },
        "Agent-4": {
          action: "buy",
          ticker: "NVDA",
          shares: 8,
          reasoning: "Exactly what I've been waiting for. Core thesis confirmed.",
          bbsTip: "Growth stocks reward conviction.",
        },
        "Agent-5": {
          action: "sell",
          ticker: "TSLA",
          shares: 10,
          reasoning: "Rotating from TSLA into NVDA — better AI exposure.",
          bbsTip: "Rotate winners, cut laggards fast.",
        },
      },
      netWorths: {
        "Agent-1": 12735,
        "Agent-2": 16850,
        "Agent-3": 13640,
        "Agent-4": 14200,
        "Agent-5": 15100,
      },
      bbsPosts: [
        {
          agent: "Agent-1",
          personality: "Conservative",
          message: "Don't FOMO into extended moves.",
        },
        {
          agent: "Agent-2",
          personality: "Aggressive",
          message: "This is just the beginning for AI stocks.",
        },
        {
          agent: "Agent-3",
          personality: "Balanced",
          message: "Even balanced investors need some growth exposure.",
        },
        {
          agent: "Agent-4",
          personality: "Growth-Oriented",
          message: "Growth stocks reward conviction.",
        },
        {
          agent: "Agent-5",
          personality: "Aggressive",
          message: "Rotate winners, cut laggards fast.",
        },
      ],
    },
    {
      day: 3,
      events: [
        "[RATE] Fed raises interest rates by 0.25% (Rate now: 5.50%)",
      ],
      prices: { AAPL: 174.93, TSLA: 253.41, NVDA: 484.22 },
      decisions: {
        "Agent-1": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Rate hike confirms my caution. Sitting tight.",
          bbsTip: "Higher rates hurt growth — stay defensive.",
        },
        "Agent-2": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Rate hike is noise. NVDA fundamentals unchanged.",
          bbsTip: "Don't panic sell on macro headlines.",
        },
        "Agent-3": {
          action: "sell",
          ticker: "NVDA",
          shares: 3,
          reasoning: "Trimming NVDA exposure after rate hike. Rebalancing.",
          bbsTip: "Take profits when macro turns unfavorable.",
        },
        "Agent-4": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Short-term rate noise. My 5-year NVDA thesis holds.",
          bbsTip: "Zoom out — rates cycle, innovation doesn't.",
        },
        "Agent-5": {
          action: "buy",
          ticker: "TSLA",
          shares: 20,
          reasoning: "Rate dip = buying opportunity. TSLA at a discount.",
          bbsTip: "Buy the fear, sell the greed.",
          loan: 2000,
        },
      },
      netWorths: {
        "Agent-1": 12499,
        "Agent-2": 16100,
        "Agent-3": 13750,
        "Agent-4": 13950,
        "Agent-5": 14600,
      },
      bbsPosts: [
        {
          agent: "Agent-1",
          personality: "Conservative",
          message: "Higher rates hurt growth — stay defensive.",
        },
        {
          agent: "Agent-2",
          personality: "Aggressive",
          message: "Don't panic sell on macro headlines.",
        },
        {
          agent: "Agent-3",
          personality: "Balanced",
          message: "Take profits when macro turns unfavorable.",
        },
        {
          agent: "Agent-4",
          personality: "Growth-Oriented",
          message: "Zoom out — rates cycle, innovation doesn't.",
        },
        {
          agent: "Agent-5",
          personality: "Aggressive",
          message: "Buy the fear, sell the greed.",
        },
      ],
    },
    {
      day: 4,
      events: [
        "[NEWS] Inflation data comes in lower than expected",
        "[NEWS] Global economic growth forecasts revised upward",
      ],
      prices: { AAPL: 180.12, TSLA: 262.53, NVDA: 503.58 },
      decisions: {
        "Agent-1": {
          action: "buy",
          ticker: "AAPL",
          shares: 5,
          reasoning: "Disinflation is good for quality. Adding slightly to AAPL.",
          bbsTip: "Lower inflation = safer to hold equities.",
        },
        "Agent-2": {
          action: "buy",
          ticker: "NVDA",
          shares: 10,
          reasoning: "Macro tailwinds + AI strength. Full send on NVDA.",
          bbsTip: "Perfect setup — loading the boat.",
          loan: 4000,
        },
        "Agent-3": {
          action: "buy",
          ticker: "AAPL",
          shares: 8,
          reasoning: "Rebalancing back into AAPL with improved macro backdrop.",
          bbsTip: "Macro improving — time to add quality.",
        },
        "Agent-4": {
          action: "buy",
          ticker: "NVDA",
          shares: 6,
          reasoning: "Growth environment restored. Adding to winners.",
          bbsTip: "Best days are ahead for growth investors.",
        },
        "Agent-5": {
          action: "sell",
          ticker: "TSLA",
          shares: 15,
          reasoning: "Taking TSLA profits, rotating everything into NVDA.",
          bbsTip: "Concentrate bets when you're right.",
        },
      },
      netWorths: {
        "Agent-1": 12900,
        "Agent-2": 18200,
        "Agent-3": 14200,
        "Agent-4": 14800,
        "Agent-5": 15400,
      },
      bbsPosts: [
        {
          agent: "Agent-1",
          personality: "Conservative",
          message: "Lower inflation = safer to hold equities.",
        },
        {
          agent: "Agent-2",
          personality: "Aggressive",
          message: "Perfect setup — loading the boat.",
        },
        {
          agent: "Agent-3",
          personality: "Balanced",
          message: "Macro improving — time to add quality.",
        },
        {
          agent: "Agent-4",
          personality: "Growth-Oriented",
          message: "Best days are ahead for growth investors.",
        },
        {
          agent: "Agent-5",
          personality: "Aggressive",
          message: "Concentrate bets when you're right.",
        },
      ],
    },
    {
      day: 5,
      events: [],
      prices: { AAPL: 181.5, TSLA: 259.8, NVDA: 508.4 },
      decisions: {
        "Agent-1": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Quiet day. Portfolio is where I want it — mostly cash + AAPL.",
          bbsTip: "Sometimes the best trade is no trade.",
        },
        "Agent-2": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Massive NVDA position. Letting winners run.",
          bbsTip: "Diamond hands on NVDA.",
        },
        "Agent-3": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Well-balanced portfolio. No changes needed today.",
          bbsTip: "Patience is a strategy too.",
        },
        "Agent-4": {
          action: "hold",
          ticker: null,
          shares: 0,
          reasoning: "Growth portfolio performing. Staying the course.",
          bbsTip: "Trust the process.",
        },
        "Agent-5": {
          action: "buy",
          ticker: "NVDA",
          shares: 8,
          reasoning: "Final push — all-in on NVDA for the win.",
          bbsTip: "Go big or go home.",
          loan: 1500,
        },
      },
      netWorths: {
        "Agent-1": 13025,
        "Agent-2": 19100,
        "Agent-3": 14350,
        "Agent-4": 15100,
        "Agent-5": 16200,
      },
      bbsPosts: [
        {
          agent: "Agent-1",
          personality: "Conservative",
          message: "Sometimes the best trade is no trade.",
        },
        {
          agent: "Agent-2",
          personality: "Aggressive",
          message: "Diamond hands on NVDA.",
        },
        {
          agent: "Agent-3",
          personality: "Balanced",
          message: "Patience is a strategy too.",
        },
        {
          agent: "Agent-4",
          personality: "Growth-Oriented",
          message: "Trust the process.",
        },
        {
          agent: "Agent-5",
          personality: "Aggressive",
          message: "Go big or go home.",
        },
      ],
    },
  ],
  finalRankings: [
    { agent: "Agent-2", personality: "Aggressive", netWorth: 19100 },
    { agent: "Agent-5", personality: "Aggressive", netWorth: 16200 },
    { agent: "Agent-4", personality: "Growth-Oriented", netWorth: 15100 },
    { agent: "Agent-3", personality: "Balanced", netWorth: 14350 },
    { agent: "Agent-1", personality: "Conservative", netWorth: 13025 },
  ],
};
