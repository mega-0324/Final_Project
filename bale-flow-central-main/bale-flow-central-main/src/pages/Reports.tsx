import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { api } from "@/lib/api";

const Reports = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboardStats().then(data => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) return <div className="p-8 text-center text-muted-foreground">Loading reports...</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Reports</h1>
        <p className="page-subtitle">Analytics and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-5">
          <h3 className="text-sm font-medium text-foreground mb-4">Recent Days Packing</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.dailyBales}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <Tooltip />
              <Bar dataKey="bales" fill="hsl(25, 95%, 53%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-lg p-5">
          <h3 className="text-sm font-medium text-foreground mb-4">Inventory Status</h3>
          <div className="flex flex-col justify-center h-[220px] space-y-4">
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span className="text-sm text-muted-foreground">Total Bales</span>
              <span className="text-xl font-bold">{stats.totalBales}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg bg-green-50/50">
              <span className="text-sm text-muted-foreground">Packed Bales</span>
              <span className="text-xl font-bold text-green-600">{stats.packedBales}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg bg-blue-50/50">
              <span className="text-sm text-muted-foreground">Delivered Bales</span>
              <span className="text-xl font-bold text-blue-600">{stats.deliveredBales}</span>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-5 lg:col-span-2">
          <h3 className="text-sm font-medium text-foreground mb-4">Party Bale Count</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.partyProduction} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" width={100} />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(220, 20%, 30%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
