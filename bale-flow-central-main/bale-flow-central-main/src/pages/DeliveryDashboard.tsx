import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import DashboardHero from "@/components/DashboardHero";
import { Package, Truck, CheckCircle } from "lucide-react";
import { api } from "@/lib/api";
import { DeliveryTimelineTracker } from "@/components/DeliveryTimelineTracker";

const DeliveryDashboard = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getDashboardStats().then(data => {
            setStats(data);
            setLoading(false);
        });
    }, []);

    if (loading || !stats) return <div className="p-8 text-center text-muted-foreground">Loading dashboard...</div>;

    return (
        <div>
            <DashboardHero
                title="Delivery Dashboard"
                subtitle="Manage and track dispatches"
                image="/images/warehouse-hero.jpg"
            />

            <DeliveryTimelineTracker role="staff" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard label="Total Packed Bales" value={stats.packedBales || 0} icon={Package} index={0} />
                <StatCard label="System Deliveries (All Time)" value={stats.deliveredBales || 0} icon={Truck} index={1} />
                <StatCard label="Total Dispatches Left" value={stats.packedBales || 0} icon={CheckCircle} index={2} />
            </div>
        </div>
    );
};

export default DeliveryDashboard;
