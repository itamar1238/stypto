import { DashboardHeader } from "@/components/dashboard/header";
import { WatchlistSection } from "@/components/dashboard/watchlist-section";
import { InsightsSection } from "@/components/dashboard/insights-section";

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <WatchlistSection />
        <InsightsSection />
      </div>
    </>
  );
}
