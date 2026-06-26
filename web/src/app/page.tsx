import {
  AgentPersonalities,
  HowItWorks,
  RunItYourself,
  SimulationDemo,
} from "@/components/sections";
import {
  DashboardHeader,
  Footer,
  MobileHeader,
  Sidebar,
} from "@/components/dashboard-shell";

export default function Home() {
  return (
    <div className="dashboard-bg min-h-screen">
      <Sidebar />
      <MobileHeader />

      <main className="lg:pl-[240px]">
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <DashboardHeader />
          <SimulationDemo />
          <HowItWorks />
          <AgentPersonalities />
          <RunItYourself />
          <Footer />
        </div>
      </main>
    </div>
  );
}
