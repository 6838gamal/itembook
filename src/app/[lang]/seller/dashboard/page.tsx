import { SellerDashboardStats } from "@/components/dashboard/seller/seller-dashboard-stats";
import { RecentTransactions } from "@/components/dashboard/seller/recent-transactions";

export default function SellerDashboard() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <SellerDashboardStats />
      <RecentTransactions />
    </div>
  )
}
