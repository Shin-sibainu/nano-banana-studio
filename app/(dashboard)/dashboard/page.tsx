import { DashboardOverview } from "@/components/dashboard/Overview";
import { DashboardCharts } from "@/components/dashboard/Charts";
import { DashboardActivity } from "@/components/dashboard/Activity";
import { DashboardTasks } from "@/components/dashboard/Tasks";

export default function DashboardPage() {
  return (
    <>
      <DashboardOverview />
      <DashboardCharts />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DashboardActivity />
        <DashboardTasks />
      </div>
    </>
  );
}