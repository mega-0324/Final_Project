import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import DashboardHero from "@/components/DashboardHero";
import { PackageCheck, Package, DollarSign, Truck } from "lucide-react";
import { api } from "@/lib/api";

const RATE = 32;

const StaffDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboardStats().then(data => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) return <div className="p-8 text-center text-muted-foreground">Loading dashboard...</div>;

  // Today's stats (mocking today as the last entry in dailyBales for demo)
  const todayBales = stats.dailyBales[stats.dailyBales.length - 1]?.bales || 0;
  const totalBales = stats.totalBales || 0;
  const estimatedWage = todayBales * RATE;

  return (
    <div>
      <DashboardHero
        title="Staff Dashboard"
        subtitle="Your daily overview"
        image="/images/textile-bales.jpg"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard label="Today's Packed Bales" value={todayBales} icon={PackageCheck} index={0} />
        <StatCard label="Total Bales in System" value={totalBales} icon={Package} index={1} />
        <StatCard label="Estimated Today's Wage" value={`₹${estimatedWage.toLocaleString()}`} icon={DollarSign} index={2} />
        <StatCard label="System Deliveries" value={stats.deliveredBales} icon={Truck} index={3} />
      </div>
    </div>
  );
};

export default StaffDashboard;
