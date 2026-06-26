"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Newspaper,
  Pause,
  Play,
  RotateCcw,
  TrendingDown,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  PERSONALITY_INFO,
  simulationData,
  STOCK_NAMES,
} from "@/lib/sample-data";
import type { AgentDecision, Personality, TradeAction } from "@/lib/types";

const { agents, days, finalRankings } = simulationData;

const STOCK_COLORS = {
  AAPL: "#5b8def",
  TSLA: "#ff4d6a",
  NVDA: "#00dca8",
} as const;

function actionBadge(action: TradeAction) {
  switch (action) {
    case "buy":
      return "badge-buy";
    case "sell":
      return "badge-sell";
    default:
      return "badge-hold";
  }
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ i, v }));
  const id = `spark-${color.replace("#", "")}`;

  return (
    <ResponsiveContainer width="100%" height={48}>
      <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#${id})`}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function StockCard({
  ticker,
  price,
  previous,
  history,
}: {
  ticker: "AAPL" | "TSLA" | "NVDA";
  price: number;
  previous?: number;
  history: number[];
}) {
  const color = STOCK_COLORS[ticker];
  const pct = previous ? ((price - previous) / previous) * 100 : 0;
  const up = pct >= 0;

  return (
    <div className="glass-card glass-card-hover p-4">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold text-white"
              style={{ background: `${color}22`, color }}
            >
              {ticker.slice(0, 1)}
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{ticker}</div>
              <div className="text-[10px] text-slate-500">{STOCK_NAMES[ticker]}</div>
            </div>
          </div>
        </div>
        <div
          className={`flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
            up ? "bg-[rgba(0,220,168,0.12)] text-[#00dca8]" : "bg-[rgba(255,77,106,0.12)] text-[#ff4d6a]"
          }`}
        >
          {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {up ? "+" : ""}
          {pct.toFixed(1)}%
        </div>
      </div>
      <div className="mb-2 font-mono text-xl font-bold text-white">
        ${price.toFixed(2)}
      </div>
      <Sparkline data={history} color={color} />
    </div>
  );
}

function DecisionRow({
  agentName,
  personality,
  color,
  decision,
}: {
  agentName: string;
  personality: Personality;
  color: string;
  decision: AgentDecision;
}) {
  const info = PERSONALITY_INFO[personality];

  return (
    <div className="flex items-start gap-3 border-b border-white/[0.04] px-4 py-3 last:border-0 hover:bg-white/[0.02]">
      <div
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs"
        style={{ background: `${color}18`, color }}
      >
        {info.emoji}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-white">{agentName}</span>
          <span className="text-[11px] text-slate-500">{personality}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${actionBadge(decision.action)}`}
          >
            {decision.action}
            {decision.ticker && decision.shares > 0
              ? ` · ${decision.shares} ${decision.ticker}`
              : ""}
          </span>
          {decision.loan && (
            <span className="text-[10px] text-amber-400">
              +${decision.loan.toLocaleString()} loan
            </span>
          )}
        </div>
        <p className="text-xs leading-relaxed text-slate-500">
          {decision.reasoning}
        </p>
      </div>
    </div>
  );
}

export function SimulationDemo() {
  const [currentDay, setCurrentDay] = useState(0);
  const [playing, setPlaying] = useState(false);

  const day = days[currentDay];
  const prevDay = currentDay > 0 ? days[currentDay - 1] : null;
  const isLastDay = currentDay === days.length - 1;

  const goNext = useCallback(() => {
    setCurrentDay((d) => Math.min(d + 1, days.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentDay((d) => Math.max(d - 1, 0));
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (isLastDay) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(goNext, 2800);
    return () => clearTimeout(timer);
  }, [playing, currentDay, isLastDay, goNext]);

  const priceHistory = (ticker: "AAPL" | "TSLA" | "NVDA") =>
    days.slice(0, currentDay + 1).map((d) => d.prices[ticker]);

  const chartData = days.slice(0, currentDay + 1).map((d) => ({
    day: `D${d.day}`,
    ...Object.fromEntries(agents.map((a) => [a.name, d.netWorths[a.name]])),
  }));

  const topAgent = [...agents].sort(
    (a, b) => day.netWorths[b.name] - day.netWorths[a.name]
  )[0];

  const tooltipStyle = {
    background: "#0c1019",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    fontSize: 12,
  };

  return (
    <section id="demo" className="mb-12">
      {/* Day control bar */}
      <div className="glass-card mb-4 flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={goPrev}
            disabled={currentDay === 0}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-slate-400 transition hover:border-white/[0.15] hover:text-white disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#00dca8]" />
              <span className="text-lg font-bold text-white">
                Day {day.day}
              </span>
              <span className="text-xs text-slate-500">/ {days.length}</span>
            </div>
            <div className="text-[11px] text-slate-500">Trading session</div>
          </div>
          <button
            onClick={goNext}
            disabled={isLastDay}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-slate-400 transition hover:border-white/[0.15] hover:text-white disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {days.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setPlaying(false);
                setCurrentDay(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === currentDay
                  ? "w-8 bg-[#00dca8]"
                  : i < currentDay
                    ? "w-3 bg-[#00dca8]/40"
                    : "w-3 bg-white/[0.1]"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-2 rounded-xl bg-[#00dca8] px-4 py-2 text-sm font-semibold text-[#06080f] transition hover:bg-[#00f0b8]"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Auto-play
              </>
            )}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setCurrentDay(0);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-slate-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Portfolio summary row */}
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card mint-glow p-4 lg:col-span-1">
          <div className="stat-label mb-2">Leading Agent</div>
          <div className="font-mono text-2xl font-bold text-white">
            ${day.netWorths[topAgent.name].toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#00dca8]">
            <Trophy className="h-3 w-3" />
            {topAgent.name} · {topAgent.personality}
          </div>
        </div>
        {(["AAPL", "TSLA", "NVDA"] as const).map((ticker) => (
          <StockCard
            key={ticker}
            ticker={ticker}
            price={day.prices[ticker]}
            previous={prevDay?.prices[ticker]}
            history={priceHistory(ticker)}
          />
        ))}
      </div>

      {/* Main dashboard grid */}
      <div className="mb-4 grid gap-4 lg:grid-cols-3">
        {/* Net worth chart */}
        <div className="glass-card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="stat-label mb-1">Performance</div>
              <h3 className="text-sm font-semibold text-white">
                Agent Net Worth
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {agents.map((a) => (
                <div key={a.name} className="flex items-center gap-1.5 text-[10px] text-slate-500">
                  <div className="h-2 w-2 rounded-full" style={{ background: a.color }} />
                  {a.name.replace("Agent-", "A")}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, ""]} />
              {agents.map((agent) => (
                <Line
                  key={agent.name}
                  type="monotone"
                  dataKey={agent.name}
                  stroke={agent.color}
                  strokeWidth={2}
                  dot={{ r: 3, fill: agent.color }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Leaderboard */}
        <div className="glass-card p-5">
          <div className="stat-label mb-3">Rankings</div>
          <div className="space-y-2">
            {[...agents]
              .sort((a, b) => day.netWorths[b.name] - day.netWorths[a.name])
              .map((agent, rank) => {
                const max = day.netWorths[topAgent.name];
                const pct = (day.netWorths[agent.name] / max) * 100;
                return (
                  <div key={agent.name} className="rounded-xl bg-white/[0.02] p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-4 text-center text-xs text-slate-500">
                          {rank + 1}
                        </span>
                        <div
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: agent.color }}
                        />
                        <span className="text-xs font-medium text-white">
                          {agent.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#00dca8]">
                        ${day.netWorths[agent.name].toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#00dca8]/60 to-[#00dca8]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>

          {isLastDay && (
            <div className="mt-4 rounded-xl border border-[rgba(0,220,168,0.2)] bg-[rgba(0,220,168,0.08)] p-4">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#00dca8]">
                <Trophy className="h-3 w-3" />
                Final Winner
              </div>
              <div className="text-sm font-bold text-white">
                {finalRankings[0].agent}
              </div>
              <div className="font-mono text-lg font-bold text-[#00dca8]">
                ${finalRankings[0].netWorth.toLocaleString()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Events + BBS row */}
      <div className="mb-4 grid gap-4 lg:grid-cols-2">
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Newspaper className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-semibold text-white">Market Events</span>
          </div>
          {day.events.length === 0 ? (
            <p className="text-xs text-slate-500">No major events today.</p>
          ) : (
            <div className="space-y-2">
              {day.events.map((event, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.04] bg-white/[0.02] p-3"
                >
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="text-xs leading-relaxed text-slate-400">
                    {event}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#5b8def]" />
            <span className="text-sm font-semibold text-white">
              Investor Forum (BBS)
            </span>
          </div>
          <div className="space-y-2">
            {day.bbsPosts.map((post, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/[0.04] bg-white/[0.02] px-3 py-2.5"
              >
                <div className="mb-1 flex items-center gap-2 text-[10px] text-slate-500">
                  <span className="font-medium text-slate-400">{post.agent}</span>
                  <span>·</span>
                  <span>{post.personality}</span>
                </div>
                <p className="text-xs text-slate-300">{post.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent decisions table */}
      <div className="glass-card overflow-hidden">
        <div className="border-b border-white/[0.06] px-5 py-4">
          <div className="stat-label mb-1">Activity</div>
          <h3 className="text-sm font-semibold text-white">Agent Decisions</h3>
        </div>
        <div>
          {agents.map((agent) => (
            <DecisionRow
              key={agent.name}
              agentName={agent.name}
              personality={agent.personality}
              color={agent.color}
              decision={day.decisions[agent.name]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
