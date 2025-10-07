import { AnalyticsStats } from "@/components/dashboard/seller/analytics-stats";
import { RecentSales } from "@/components/dashboard/seller/recent-sales";
import { SalesOverTime } from "@/components/dashboard/seller/sales-over-time";

export default function SellerAnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
        <AnalyticsStats />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <SalesOverTime />
            </div>
            <div>
                <RecentSales />
            </div>
        </div>
    </div>
  );
}
