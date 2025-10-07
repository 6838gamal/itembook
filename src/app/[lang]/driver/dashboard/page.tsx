import { DeliveryRequestList } from "@/components/dashboard/driver/delivery-request-list";
import { RouteOverview } from "@/components/dashboard/driver/route-overview";

export default function DriverDashboardPage() {
    return (
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
            <DeliveryRequestList />
            <div className="hidden lg:block">
                <RouteOverview />
            </div>
        </div>
    );
}
