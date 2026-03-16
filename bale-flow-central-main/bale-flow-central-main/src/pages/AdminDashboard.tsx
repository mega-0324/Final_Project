import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import DashboardHero from "@/components/DashboardHero";
import { Users, FileText, Package, PackageCheck, Truck, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { DeliveryTimelineTracker } from "@/components/DeliveryTimelineTracker";

const COLORS = ["hsl(25, 95%, 53%)", "hsl(220, 20%, 30%)", "hsl(220, 14%, 50%)", "hsl(220, 14%, 70%)", "hsl(220, 14%, 85%)"];

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboardStats().then(data => {
      setStats(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      toast.error("Failed to load dashboard data.");
    });
  }, []);

  if (loading || !stats) return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading dashboard stats...</div>;

  const { totalParties, packingSlips, totalBales, packedBales, deliveredBales, dailyBales, partyProduction } = stats;

  return (
    <div className="space-y-6">
      <DashboardHero
        title="Admin Dashboard"
        subtitle="Overview of godown operations"
        image="/images/warehouse-hero.jpg"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Parties" value={totalParties} icon={Users} index={0} />
        <StatCard label="Packing Slips" value={packingSlips} icon={FileText} index={1} />
        <StatCard label="Bales Generated" value={totalBales} icon={Package} index={2} />
        <StatCard label="Packed Bales" value={packedBales} icon={PackageCheck} index={3} />
        <StatCard label="Delivered Bales" value={deliveredBales} icon={Truck} index={4} />
        <StatCard label="Staff Count" value={stats.staffStats.length} icon={Users} index={5} />
      </div>

      <DeliveryTimelineTracker role="admin" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        <div className="bg-card border rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Daily Bale Packing</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={dailyBales}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <Tooltip />
              <Bar dataKey="bales" fill="hsl(25, 95%, 53%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Party Production</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={partyProduction} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name }) => name}>
                {partyProduction.map((_: any, index: number) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
