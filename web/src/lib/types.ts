export type Personality =
  | "Conservative"
  | "Aggressive"
  | "Balanced"
  | "Growth-Oriented";

export type TradeAction = "buy" | "sell" | "hold";

export interface Agent {
  id: number;
  name: string;
  personality: Personality;
  color: string;
}

export interface StockPrices {
  AAPL: number;
  TSLA: number;
  NVDA: number;
}

export interface AgentDecision {
  action: TradeAction;
  ticker: string | null;
  shares: number;
  reasoning: string;
  bbsTip: string;
  loan?: number;
}

export interface BbsPost {
  agent: string;
  personality: Personality;
  message: string;
}

export interface DayData {
  day: number;
  events: string[];
  prices: StockPrices;
  decisions: Record<string, AgentDecision>;
  netWorths: Record<string, number>;
  bbsPosts: BbsPost[];
}

export interface SimulationData {
  agents: Agent[];
  days: DayData[];
  finalRankings: { agent: string; personality: Personality; netWorth: number }[];
}
