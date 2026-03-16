import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Truck, MapPin, Search, Plus, Save } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { DeliveryTimelineTracker } from "@/components/DeliveryTimelineTracker";

const TRANSPORT_LIST = [
  "Vikas",
  "Cirava",
  "BCC",
  "BTC",
  "Pawan",
  "Hemanth",
  "Delhi Punjab",
  "DRTC Delhi Rajasthan"
];

const DeliveryLot = () => {
  const [parties, setParties] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [bales, setBales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [partyId, setPartyId] = useState("");
  const [transportName, setTransportName] = useState("");
  const [staffId, setStaffId] = useState("");
  const [selectedBaleIds, setSelectedBaleIds] = useState<number[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ps, ss, bs] = await Promise.all([
          api.getParties(),
          api.getStaff(),
          api.getBales(undefined, "Packed") // Only show packed bales for delivery
        ]);
        setParties(ps);
        setStaff(ss);
        setBales(bs);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load inventory.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleBale = (id: number) => {
    setSelectedBaleIds(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  const handleRecordDelivery = async () => {
    if (!partyId || !staffId || !transportName || selectedBaleIds.length === 0) {
      toast.error("Please fill all fields and select bales.");
      return;
    }

    setLoading(true);
    try {
      await api.recordDeliveriesBulk({
        baleIds: selectedBaleIds,
        transportName: transportName,
        partyId: parseInt(partyId),
        staffId: parseInt(staffId),
      });
      toast.success("Delivery recorded successfully!");
      // Refresh available bales
      const bs = await api.getBales(undefined, "Packed");
      setBales(bs);
      setSelectedBaleIds([]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to record delivery.");
    } finally {
      setLoading(false);
    }
  };

  const filteredBales = partyId ? bales.filter(b => b.partyId === parseInt(partyId)) : bales;

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Delivery Lot Entry</h1>
        <p className="page-subtitle">Assign transport and record bale deliveries</p>
      </div>

      <div className="bg-card border rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Party Name</label>
            <Select value={partyId} onValueChange={setPartyId}>
              <SelectTrigger><SelectValue placeholder="Select party" /></SelectTrigger>
              <SelectContent>
                {parties.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Delivered By (Transport Staff)</label>
            <Select value={staffId} onValueChange={setStaffId}>
              <SelectTrigger><SelectValue placeholder="Select staff..." /></SelectTrigger>
              <SelectContent>
                {staff.filter(s => s.role === "DeliveryStaff").map(s => <SelectItem key={s.id} value={s.id.toString()}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Transport details</label>
            <Select value={transportName} onValueChange={setTransportName}>
              <SelectTrigger><SelectValue placeholder="Select transport" /></SelectTrigger>
              <SelectContent>
                {TRANSPORT_LIST.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Truck size={16} /> Select Packed Bales for Delivery
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-48 overflow-y-auto">
            {filteredBales.length === 0 ? (
              <div className="col-span-4 py-8 text-center text-muted-foreground italic">No packed bales available for selected party.</div>
            ) : filteredBales.map((bale) => (
              <label
                key={bale.id}
                className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer transition-all ${selectedBaleIds.includes(bale.id) ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-muted-foreground"
                  }`}
              >
                <Checkbox checked={selectedBaleIds.includes(bale.id)} onCheckedChange={() => toggleBale(bale.id)} />
                <div className="flex-1">
                  <p className="font-mono text-sm font-medium">{bale.baleNumber}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{bale.partyName}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end gap-3 items-center">
          <span className="text-sm text-muted-foreground mr-auto">{selectedBaleIds.length} bales selected</span>
          <Button onClick={handleRecordDelivery} disabled={loading}>
            {loading ? "RECORDING..." : <><Save size={16} className="mr-2" /> Finish & Record Delivery</>}
          </Button>
        </div>
      </div>

      <DeliveryTimelineTracker role="staff" />
    </div>
  );
};

export default DeliveryLot;
