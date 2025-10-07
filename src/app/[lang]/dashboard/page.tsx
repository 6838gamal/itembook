"use client";

import { BuyerDashboardStats } from "@/components/dashboard/buyer/buyer-dashboard-stats";
import { FavoriteShops } from "@/components/dashboard/buyer/favorite-shops";
import { RecentOrders } from "@/components/dashboard/buyer/recent-orders";
import { SmartSuggester } from "@/components/smart-suggester";

export default function Dashboard() {
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 xl:col-span-2">
        <BuyerDashboardStats />
        <SmartSuggester />
        <FavoriteShops />
      </div>
      <div className="xl:col-span-1">
        <RecentOrders />
      </div>
    </div>
  );
}
