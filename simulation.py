import random
import csv
import os
from datetime import datetime
from config import NUM_AGENTS, NUM_DAYS, PERSONALITIES, INTEREST_RATE_EVENT_CHANCE, NEWS_EVENT_CHANCE
from agent import InvestorAgent
from market import Market
from bbs import BulletinBoard
from events import EventGenerator


class Simulation:
    def __init__(self):
        self.market = Market()
        self.bbs = BulletinBoard()
        self.event_gen = EventGenerator()

        # Create agents with random personalities
        self.agents = []
        for i in range(1, NUM_AGENTS + 1):
            personality = random.choice(PERSONALITIES)
            self.agents.append(InvestorAgent(agent_id=i, personality=personality))

        self.daily_logs = []

    def run(self):
        print("=" * 60)
        print("       STOCKAGENT SIMULATION — Powered by Claude")
        print("=" * 60)
        self._print_initial_state()

        for day in range(1, NUM_DAYS + 1):
            self._run_day(day)

        self._print_final_results()

    def _run_day(self, day: int):
        print(f"\n{'─'*60}")
        print(f"  📅 DAY {day}")
        print(f"{'─'*60}")

        # 1. Generate external events
        events = self.event_gen.get_daily_events(
            INTEREST_RATE_EVENT_CHANCE, NEWS_EVENT_CHANCE
        )
        events_text = self.event_gen.format_for_agent(events)

        if events["summary"]:
            print(f"\n  🌍 External Events:")
            for e in events["summary"]:
                print(f"     {e}")
        else:
            print("  🌍 No major external events today.")

        # 2. Show current prices
        print(f"\n  📈 Stock Prices:\n{self.market.format_prices()}")

        # 3. Each agent decides and acts
        print(f"\n  🤖 Agent Decisions:")
        bbs_posts = self.bbs.get_recent_posts(n=5)
        prices = self.market.get_prices()

        day_log = {"day": day, "events": events["summary"], "trades": []}

        for agent in self.agents:
            print(f"\n  [{agent.name} | {agent.personality}] Thinking...", end=" ", flush=True)
            decision = agent.decide(prices, events_text, bbs_posts, day)

            print(f"→ {decision['action'].upper()}", end="")

            # Apply loan if requested
            if decision["take_loan"] and decision["loan_amount"] > 0:
                agent.apply_loan(decision["loan_amount"])
                print(f" + LOAN ${decision['loan_amount']:.0f}", end="")

            # Execute trade
            if decision["action"] in ("buy", "sell") and decision["ticker"] and decision["shares"] > 0:
                result = self.market.execute_trade(
                    agent, decision["action"], decision["ticker"], decision["shares"]
                )
                if result["success"]:
                    print(f" {decision['shares']}x {decision['ticker']} @ ${prices[decision['ticker']]:.2f}")
                    day_log["trades"].append(result)
                else:
                    print(f" (FAILED: {result['reason']})")
            else:
                print()  # newline

            print(f"     💭 {decision['reasoning']}")

            # Post tip to BBS
            self.bbs.post(agent.name, agent.personality, decision["bbs_tip"], day)

            # Apply daily loan interest
            agent.apply_daily_loan_interest()

        # 4. Close the trading day (update prices)
        self.market.close_day(events)
        self.daily_logs.append(day_log)

        # 5. Show end-of-day net worths
        updated_prices = self.market.get_prices()
        print(f"\n  💰 End-of-Day Net Worth:")
        for agent in self.agents:
            nw = agent.net_worth(updated_prices)
            print(f"     {agent.name} ({agent.personality}): ${nw:,.2f}")

        # 6. Interactive chat
        self._chat_with_agent(updated_prices)

    def _chat_with_agent(self, prices: dict):
        """Interactive chat with any agent after each trading day."""
        print(f"\n  💬 Talk to an agent? Enter 1-{NUM_AGENTS} or press Enter to skip:")
        choice = input("     > ").strip()

        if not choice:
            return

        try:
            agent = self.agents[int(choice) - 1]
        except (IndexError, ValueError):
            print("     Invalid choice, skipping.")
            return

        print(f"\n  ┌─ Chatting with {agent.name} ({agent.personality})")
        print(f"  │  Net worth: ${agent.net_worth(prices):,.2f} | Cash: ${agent.cash:,.2f}")
        print(f"  │  Type 'done' to continue the simulation, 'agents' to switch agent.")
        print(f"  └─────────────────────────────────────────\n")

        chat_history = []  # Keeps conversation context across turns

        while True:
            user_input = input("  You: ").strip()

            if not user_input:
                continue

            if user_input.lower() == "done":
                print()
                break

            if user_input.lower() == "agents":
                # Let user switch to a different agent
                print(f"\n  Available agents:")
                for a in self.agents:
                    nw = a.net_worth(prices)
                    print(f"     {a.id}. {a.name} ({a.personality}) — ${nw:,.2f}")
                new_choice = input("  Switch to: ").strip()
                try:
                    agent = self.agents[int(new_choice) - 1]
                    chat_history = []  # Reset history for new agent
                    print(f"\n  ┌─ Switched to {agent.name} ({agent.personality})\n")
                except (IndexError, ValueError):
                    print("  Invalid, staying with current agent.")
                continue

            # Get agent response
            reply = agent.chat(user_input, prices, chat_history)
            print(f"  {agent.name}: {reply}\n")

            # Save to history for multi-turn context
            chat_history.append({"role": "user", "content": user_input})
            chat_history.append({"role": "assistant", "content": reply})

            # Keep history from growing too long (last 6 turns)
            if len(chat_history) > 12:
                chat_history = chat_history[-12:]

    def _print_initial_state(self):
        print(f"\n  Agents: {NUM_AGENTS}  |  Trading Days: {NUM_DAYS}")
        print(f"  Stocks: {', '.join(self.market.prices.keys())}")
        print(f"\n  🤖 Agents:")
        for a in self.agents:
            print(f"     {a.name} | {a.personality} | Starting cash: ${a.cash:,}")
        print(f"\n  📈 Starting Prices:\n{self.market.format_prices()}")

    def _print_final_results(self):
        print(f"\n{'='*60}")
        print("  📊 FINAL RESULTS")
        print(f"{'='*60}")

        final_prices = self.market.get_prices()
        results = sorted(
            [(a, a.net_worth(final_prices)) for a in self.agents],
            key=lambda x: x[1], reverse=True
        )

        print(f"\n  🏆 Final Rankings:")
        for rank, (agent, nw) in enumerate(results, 1):
            medal = ["🥇", "🥈", "🥉", "  ", "  "][min(rank - 1, 4)]
            print(f"  {medal} #{rank}  {agent.name} ({agent.personality}): ${nw:,.2f}")

        print(f"\n  📈 Final Stock Prices:\n{self.market.format_prices()}")

        print(f"\n  📋 BBS — Last posts from agents:")
        print(self.bbs.get_recent_posts(n=NUM_AGENTS))

        # Export to CSV
        self._export_csv()

        print(f"\n{'='*60}\n")

    def _export_csv(self):
        """Export simulation results to a CSV file."""
        timestamp = datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
        filename = f"results_{timestamp}.csv"
        filepath = os.path.join(os.path.dirname(__file__), filename)

        final_prices = self.market.get_prices()
        price_history = self.market.get_price_summary()

        with open(filepath, "w", newline="") as f:
            writer = csv.writer(f)

            # --- Sheet 1: Agent Net Worth Per Day ---
            writer.writerow(["=== AGENT NET WORTH PER DAY ==="])
            header = ["Day"] + [f"{a.name} ({a.personality})" for a in self.agents]
            writer.writerow(header)

            # Reconstruct daily net worths from price history
            for day_idx in range(NUM_DAYS + 1):
                row = [day_idx]
                day_prices = {
                    ticker: hist[day_idx] if day_idx < len(hist) else hist[-1]
                    for ticker, hist in price_history.items()
                }
                for agent in self.agents:
                    # Approximate net worth using final holdings + day price
                    stock_val = sum(day_prices.get(t, 0) * s
                                    for t, s in agent.holdings.items())
                    nw = round(agent.cash + stock_val - agent.loan, 2)
                    row.append(nw)
                writer.writerow(row)

            writer.writerow([])

            # --- Sheet 2: Stock Price History ---
            writer.writerow(["=== STOCK PRICE HISTORY ==="])
            writer.writerow(["Day"] + list(price_history.keys()))
            max_days = max(len(v) for v in price_history.values())
            for i in range(max_days):
                row = [i] + [
                    round(price_history[t][i], 2) if i < len(price_history[t]) else ""
                    for t in price_history
                ]
                writer.writerow(row)

            writer.writerow([])

            # --- Sheet 3: Daily Events ---
            writer.writerow(["=== DAILY EVENTS ==="])
            writer.writerow(["Day", "Events"])
            for log in self.daily_logs:
                events_str = " | ".join(log["events"]) if log["events"] else "No events"
                writer.writerow([log["day"], events_str])

            writer.writerow([])

            # --- Sheet 4: Final Rankings ---
            writer.writerow(["=== FINAL RANKINGS ==="])
            writer.writerow(["Rank", "Agent", "Personality", "Final Net Worth",
                             "Cash", "Loan", "Holdings"])
            results = sorted(self.agents,
                             key=lambda a: a.net_worth(final_prices), reverse=True)
            for rank, agent in enumerate(results, 1):
                holdings_str = ", ".join(
                    f"{s}x {t}" for t, s in agent.holdings.items()
                ) or "None"
                writer.writerow([
                    rank, agent.name, agent.personality,
                    agent.net_worth(final_prices),
                    round(agent.cash, 2), round(agent.loan, 2),
                    holdings_str
                ])

        print(f"\n  💾 Results exported to: {filename}")
