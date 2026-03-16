import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { toast } from "sonner";

const DeliverySlipEntry = () => {
  const navigate = useNavigate();
  const [parties, setParties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [partyId, setPartyId] = useState("");
  const [transportName, setTransportName] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [defaultPieceTypeId, setDefaultPieceTypeId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ps, pts] = await Promise.all([
          api.getParties(),
          api.getPieceTypes()
        ]);
        setParties(ps);
        if (pts && pts.length > 0) {
          setDefaultPieceTypeId(pts[0].id);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load initial data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    if (!partyId || !transportName) {
      toast.error("Please fill all fields.");
      return;
    }

    setLoading(true);
    try {
      await api.createDeliverySlip({
        partyId: parseInt(partyId),
        transportName: transportName,
        deliveryDate: new Date(date).toISOString(),
        pieceTypeId: defaultPieceTypeId || 1,
        totalBundles: 0,
        pieces: []
      });
      toast.success("Delivery slip registered successfully!");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save delivery slip.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="page-header">
        <h1 className="page-title flex items-center gap-3"><Truck className="w-8 h-8 text-primary" /> Delivery Slip Registration</h1>
        <p className="page-subtitle">Record incoming fabrics physically dropped off by parties. Piece calculations are now automated in the Packing Slip module instead.</p>
      </div>

      <div className="bg-card border rounded-lg p-6 space-y-6 max-w-xl">
        <div className="space-y-4">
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
            <label className="text-sm font-medium">Transport details / Deliverer Name</label>
            <Input type="text" value={transportName} onChange={(e) => setTransportName(e.target.value)} placeholder="e.g. Vikas" />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Arrival Date</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end gap-3">
          <Button variant="outline" onClick={() => navigate("/admin")}>Cancel</Button>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? "SAVING..." : <><Save size={16} className="mr-2" /> Register Delivery Intake</>}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeliverySlipEntry;
