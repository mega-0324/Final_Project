import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import * as signalR from "@microsoft/signalr";

type BaleStatus = "Created" | "Packed" | "Delivered";

const BaleManagement = () => {
  const [bales, setBales] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const fetchBales = () => {
    api.getBales().then(data => {
      setBales(data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchBales();

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5247/notificationHub")
      .withAutomaticReconnect()
      .build();

    connection.on("ReceiveNotification", () => {
      // Auto-refresh when delivery is completed
      fetchBales();
    });

    connection.start().catch(err => console.error("SignalR Bale Connection Error: ", err));

    return () => {
      connection.stop();
    };
  }, []);

  const filtered = filter === "all" ? bales : bales.filter((b) => b.status === filter);

  const statusClass = (s: string) =>
    s === "Created" ? "status-badge status-created" : s === "Packed" ? "status-badge status-packed" : "status-badge status-delivered";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="page-header mb-0">
          <h1 className="page-title">Bale Management</h1>
          <p className="page-subtitle">{loading ? "Loading..." : `${filtered.length} bales`}</p>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Created">Created</SelectItem>
            <SelectItem value="Packed">Packed</SelectItem>
            <SelectItem value="Delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Bale ID</th><th>Party</th><th>Meter</th><th>Status</th></tr>
          </thead>
          <tbody>
            {filtered.map((bale) => (
              <tr key={bale.id}>
                <td className="font-mono font-medium">{bale.baleNumber}</td>
                <td>{bale.partyName}</td>
                <td className="font-mono">{bale.totalMeter}</td>
                <td><span className={statusClass(bale.status)}>{bale.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BaleManagement;
