import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package, Plus, Search, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { toast } from "sonner";

const StaffPackingEntry = () => {
  const [staff, setStaff] = useState<any[]>([]);
  const [availableBales, setAvailableBales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [staffId, setStaffId] = useState("");
  const [selectedBaleIds, setSelectedBaleIds] = useState<number[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [ss, bs] = await Promise.all([
        api.getStaff(),
        api.getBales(undefined, "Created") // Only show un-packed bales
      ]);
      setStaff(ss);
      setAvailableBales(bs);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleBale = (id: number) => {
    setSelectedBaleIds(prev => prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]);
  };

  const handleSave = async () => {
    if (!staffId || selectedBaleIds.length === 0) {
      toast.error("Please select a staff and at least one bale.");
      return;
    }

    setLoading(true);
    try {
      // Issue multiple API calls since endpoint handles a single BaleId
      await Promise.all(selectedBaleIds.map(baleId =>
        api.recordPackTrack({
          staffId: parseInt(staffId),
          baleId: baleId,
          packingDate: date
        })
      ));
      toast.success("Packing entry recorded!");
      setSelectedBaleIds([]);
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to record packing entry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="page-header">
        <h1 className="page-title">Daily Packing Entry</h1>
        <p className="page-subtitle">Select packed bales for the day</p>
      </div>

      <div className="bg-card border rounded-lg p-6 space-y-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 flex-1">
            <label className="text-sm font-medium">Your Name (Staff)</label>
            <Select value={staffId} onValueChange={setStaffId}>
              <SelectTrigger><SelectValue placeholder="Select who you are" /></SelectTrigger>
              <SelectContent>
                {staff.filter(s => s.role === "PackingStaff").map(s => <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 flex-1">
            <label className="text-sm font-medium">Packing Date</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Package size={16} /> Select Available Bales
            </h3>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedBaleIds(availableBales.map(b => b.id))}
                disabled={availableBales.length === 0}
              >
                Select All
              </Button>
              <span className="text-xs font-mono text-muted-foreground">{availableBales.length} available</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-48 overflow-y-auto p-1">
            {availableBales.length === 0 ? (
              <div className="col-span-4 py-8 text-center text-muted-foreground italic">No un-packed bales found. Generate a packing slip first.</div>
            ) : availableBales.map((b) => (
              <label
                key={b.id}
                className={`flex items-center gap-2 p-3 rounded-md border cursor-pointer transition-all ${selectedBaleIds.includes(b.id) ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-muted-foreground"
                  }`}
              >
                <Checkbox checked={selectedBaleIds.includes(b.id)} onCheckedChange={() => toggleBale(b.id)} />
                <div className="flex-1">
                  <p className="font-mono text-sm font-medium">{b.baleNumber}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{b.partyName}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end gap-3 items-center">
          <span className="text-sm text-muted-foreground mr-auto">{selectedBaleIds.length} bales selected</span>
          <Button className="w-full sm:w-auto" onClick={handleSave} disabled={loading}>
            {loading ? "RECORDING..." : <><Save size={16} className="mr-2" /> Finish Entry</>}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StaffPackingEntry;
