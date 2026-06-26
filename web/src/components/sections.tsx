"use client";

import { ExternalLink, Terminal } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Events hit the market",
      desc: "Interest rate changes and breaking news shift sentiment, affecting all stock prices.",
      color: "#5b8def",
    },
    {
      num: "02",
      title: "Agents decide & trade",
      desc: "Each Claude agent reads prices, events, and forum tips — then buys, sells, or holds.",
      color: "#00dca8",
    },
    {
      num: "03",
      title: "Prices move",
      desc: "Trades create pressure. End-of-day sentiment and noise update stock prices.",
      color: "#a78bfa",
    },
    {
      num: "04",
      title: "Forum tips spread",
      desc: "Agents post tips to the BBS. Others read them before tomorrow's decisions.",
      color: "#fb923c",
    },
  ];

  return (
    <section id="how-it-works" className="mb-12">
      <div className="mb-6">
        <div className="stat-label mb-2">Process</div>
        <h2 className="text-xl font-bold text-white">How a trading day works</h2>
        <p className="mt-1 text-sm text-slate-500">
          Each day follows the same loop — like real markets, with AI making every call.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.num}
            className="glass-card glass-card-hover relative overflow-hidden p-5"
          >
            <div
              className="absolute right-0 top-0 h-16 w-16 opacity-20"
              style={{
                background: `radial-gradient(circle at top right, ${step.color}, transparent 70%)`,
              }}
            />
            <div
              className="mb-3 inline-flex rounded-lg px-2 py-1 font-mono text-[10px] font-bold"
              style={{
                background: `${step.color}18`,
                color: step.color,
              }}
            >
              {step.num}
            </div>
            <h3 className="mb-2 text-sm font-semibold text-white">{step.title}</h3>
            <p className="text-xs leading-relaxed text-slate-500">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AgentPersonalities() {
  const agents = [
    {
      name: "Conservative",
      emoji: "🛡️",
      accent: "#5b8def",
      desc: "Low risk, small positions, avoids loans. Sticks with blue chips.",
      risk: 25,
    },
    {
      name: "Aggressive",
      emoji: "🔥",
      accent: "#ff4d6a",
      desc: "Large positions, uses loans, chases momentum. High risk, high reward.",
      risk: 95,
    },
    {
      name: "Balanced",
      emoji: "⚖️",
      accent: "#a78bfa",
      desc: "Mix of safe and growth plays. Rebalances when macro shifts.",
      risk: 55,
    },
    {
      name: "Growth-Oriented",
      emoji: "🚀",
      accent: "#00dca8",
      desc: "Focuses on high-growth stocks like NVDA. Medium risk, long horizon.",
      risk: 70,
    },
  ];

  return (
    <section id="agents" className="mb-12">
      <div className="mb-6">
        <div className="stat-label mb-2">Profiles</div>
        <h2 className="text-xl font-bold text-white">Agent personalities</h2>
        <p className="mt-1 text-sm text-slate-500">
          Same market event, completely different trades.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {agents.map((agent) => (
          <div
            key={agent.name}
            className="glass-card glass-card-hover p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
                  style={{ background: `${agent.accent}18` }}
                >
                  {agent.emoji}
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: agent.accent }}
                  >
                    {agent.name}
                  </h3>
                  <div className="text-[11px] text-slate-500">Risk appetite</div>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-white">
                {agent.risk}%
              </span>
            </div>
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${agent.risk}%`,
                  background: `linear-gradient(90deg, ${agent.accent}88, ${agent.accent})`,
                }}
              />
            </div>
            <p className="text-xs leading-relaxed text-slate-500">{agent.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RunItYourself() {
  return (
    <section id="setup" className="mb-4">
      <div className="glass-card mint-glow overflow-hidden">
        <div className="border-b border-white/[0.06] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,220,168,0.12)]">
              <Terminal className="h-5 w-5 text-[#00dca8]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Run the real simulation
              </h2>
              <p className="text-sm text-slate-500">
                Live Claude API calls · Chat with agents · Full 10-day run
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-2">
            {[
              "git clone https://github.com/Akash9900/stockagent.git",
              "cd stockagent && pip install -r requirements.txt",
              "export ANTHROPIC_API_KEY=sk-ant-your-key-here",
              "python main.py",
            ].map((cmd, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-white/[0.04] bg-[#06080f] px-4 py-3 font-mono text-xs text-[#00dca8]"
              >
                <span className="text-slate-600">❯</span>
                {cmd}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              ~$0.01–0.05 total with default settings (Claude Haiku)
            </p>
            <a
              href="https://github.com/Akash9900/stockagent"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00dca8] px-4 py-2.5 text-sm font-semibold text-[#06080f] transition hover:bg-[#00f0b8]"
            >
              Open on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SimulationDemo } from "./simulation-demo";
