import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { DollarSign, Calendar, Calculator, Download } from "lucide-react";

const RATE = 32;

const WeeklyWage = () => {
  const [staff, setStaff] = useState<any[]>([]);
  const [staffId, setStaffId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [wages, setWages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getStaff().then(setStaff).catch(err => {
      console.error(err);
      toast.error("Failed to load staff list.");
    });
  }, []);

  const handleCalculate = async () => {
    if (!staffId || !startDate || !endDate) {
      toast.error("Please fill all fields.");
      return;
    }

    setLoading(true);
    try {
      const result = await api.calculateWages({
        staffId: parseInt(staffId),
        weekStartDate: new Date(startDate),
        weekEndDate: new Date(endDate)
      });
      setWages([result]);
      toast.success("Wage calculated!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to calculate wage.");
    } finally {
      setLoading(false);
    }
  };

  const totalWage = wages.reduce((sum, w) => sum + w.totalWage, 0);
  const totalBales = wages.reduce((sum, w) => sum + w.totalBales, 0);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Weekly Wage Calculation</h1>
        <p className="page-subtitle">Rate: ₹{RATE} per bale</p>
      </div>

      <div className="bg-card border rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-1.5 flex-1">
            <label className="text-xs font-medium mb-1 block">Selected Staff</label>
            <Select value={staffId} onValueChange={setStaffId}>
              <SelectTrigger><SelectValue placeholder="Staff" /></SelectTrigger>
              <SelectContent>
                {staff.map((s) => <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 flex-1">
            <label className="text-xs font-medium mb-1 block">Start Date</label>
            <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="space-y-1.5 flex-1">
            <label className="text-xs font-medium mb-1 block">End Date</label>
            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <Button onClick={handleCalculate} disabled={loading} className="w-full sm:w-auto">
            {loading ? "..." : <><Calculator size={16} className="mr-2" /> Calculate</>}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="stat-card">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-muted-foreground">Total Bales</span>
              <Calendar size={16} className="text-muted-foreground" />
            </div>
            <p className="stat-value font-display">{totalBales}</p>
          </div>
          <div className="stat-card">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-muted-foreground">Total Amount</span>
              <DollarSign size={16} className="text-muted-foreground" />
            </div>
            <p className="stat-value font-display text-primary">₹{totalWage.toLocaleString()}</p>
          </div>
          <div className="stat-card">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-muted-foreground">Date Range</span>
              <Download size={16} className="text-muted-foreground" />
            </div>
            <p className="text-sm font-medium pt-2">{startDate || "N/A"} to {endDate || "N/A"}</p>
          </div>
        </div>

        <div className="bg-card border rounded-lg overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Staff Name</th><th>Bales Handled</th><th>Rate/Bale</th><th>Gross Salary</th></tr>
            </thead>
            <tbody>
              {wages.length === 0 ? (
                <tr><td colSpan={4} className="py-10 text-center text-muted-foreground italic tracking-widest uppercase text-xs">NO CALCULATION PERFORMED</td></tr>
              ) : (
                wages.map((row, i) => (
                  <tr key={i}>
                    <td className="font-semibold text-foreground">{row.staffName}</td>
                    <td className="font-mono font-medium">{row.totalBales}</td>
                    <td className="font-mono text-muted-foreground">₹{RATE}</td>
                    <td className="font-mono font-bold text-primary">₹{row.totalWage.toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WeeklyWage;
