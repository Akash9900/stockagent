"use client";

import {
  BarChart3,
  Bot,
  Code2,
  LayoutDashboard,
  MessageSquare,
  Play,
  Sparkles,
  Terminal,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "demo", label: "Live Simulation", icon: Play },
  { id: "how-it-works", label: "How It Works", icon: Sparkles },
  { id: "agents", label: "AI Agents", icon: Users },
  { id: "setup", label: "Run Locally", icon: Terminal },
];

export function Sidebar() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const sections = navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[240px] flex-col border-r border-white/[0.06] bg-[#080b12]/95 backdrop-blur-xl lg:flex">
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,220,168,0.12)] ring-1 ring-[rgba(0,220,168,0.2)]">
          <TrendingUp className="h-4 w-4 text-[#00dca8]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">StockAgent</div>
          <div className="text-[11px] text-slate-500">AI Trading Sim</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`sidebar-link ${active === id ? "active" : ""}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </a>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <div className="glass-card mb-3 p-3">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#00dca8]">
            <Bot className="h-3 w-3" />
            Powered by Claude
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            5 AI agents compete in a simulated market over multiple trading days.
          </p>
        </div>
        <a
          href="https://github.com/Akash9900/stockagent"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-link w-full text-xs"
        >
          <Code2 className="h-4 w-4" />
          View Source
        </a>
      </div>
    </aside>
  );
}

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/[0.06] bg-[#080b12]/90 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(0,220,168,0.12)]">
          <TrendingUp className="h-4 w-4 text-[#00dca8]" />
        </div>
        <span className="text-sm font-semibold">StockAgent</span>
      </div>
      <a
        href="https://github.com/Akash9900/stockagent"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-white/[0.08] p-2 text-slate-400"
      >
        <Code2 className="h-4 w-4" />
      </a>
    </header>
  );
}

export function DashboardHeader() {
  return (
    <section id="overview" className="mb-8">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#00dca8]">
        <BarChart3 className="h-3.5 w-3.5" />
        Market Dashboard
      </div>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        AI investors. Real decisions.{" "}
        <span className="text-[#00dca8]">One market.</span>
      </h1>
      <p className="max-w-2xl text-[15px] leading-relaxed text-slate-400">
        StockAgent simulates a stock market where Claude-powered agents with
        unique personalities trade AAPL, TSLA, and NVDA — reacting to events,
        sharing tips, and competing for the highest net worth.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "AI Agents", value: "5", sub: "Unique personalities" },
          { label: "Stocks", value: "3", sub: "AAPL · TSLA · NVDA" },
          { label: "Events", value: "Live", sub: "Rates & news" },
          { label: "Engine", value: "Claude", sub: "Haiku model" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card glass-card-hover p-4">
            <div className="stat-label mb-2">{stat.label}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="mt-0.5 text-xs text-slate-500">{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 border-t border-white/[0.06] pt-8 pb-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <MessageSquare className="h-4 w-4" />
          Inspired by{" "}
          <a
            href="https://arxiv.org/abs/2407.18957"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#00dca8]"
          >
            When AI Meets Finance
          </a>
        </div>
        <p className="text-xs text-slate-600">
          Design inspired by{" "}
          <a
            href="https://dribbble.com/shots/26376426-Metamint-Stock-Market-Dashboard-UI"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-[#00dca8]"
          >
            Metamint Dashboard
          </a>
        </p>
      </div>
    </footer>
  );
}
