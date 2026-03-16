import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Package, Truck, FileText, ArrowLeft, Building2, MapPin, Phone, User } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

const PartyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [party, setParty] = useState<any>(null);
    const [bales, setBales] = useState<any[]>([]);
    const [deliveries, setDeliveries] = useState<any[]>([]);
    const [packingSlips, setPackingSlips] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchDetails = async () => {
            try {
                const [p, allBales, allDeliveries, allSlips] = await Promise.all([
                    api.getPartyById(parseInt(id)),
                    api.getBales(parseInt(id)),
                    api.getDeliveries(),
                    api.getPackingSlips?.() || Promise.resolve([])
                ]);

                setParty(p);
                setBales(allBales);

                // Filter deliveries and slips by this party
                setDeliveries(allDeliveries.filter((d: any) => d.partyId === parseInt(id)));
                setPackingSlips(allSlips.filter((s: any) => s.partyId === parseInt(id)));

            } catch (err) {
                console.error(err);
                toast.error("Failed to load party details");
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return <div className="p-10 text-center text-muted-foreground">Loading specific party details...</div>;
    }

    if (!party) {
        return <div className="p-10 text-center text-muted-foreground">Party not found.</div>;
    }

    const deliveredBales = bales.filter(b => b.status === "Delivered").length;
    const packedBales = bales.filter(b => b.status === "Packed").length;
    const createdBales = bales.filter(b => b.status === "Created").length;

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center gap-4 border-b pb-4">
                <Button variant="ghost" size="icon" onClick={() => navigate("/parties")}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="page-title flex items-center gap-2"><Building2 className="w-8 h-8 text-primary" /> {party.name}</h1>
                    <p className="page-subtitle">Detailed Ledger & Activity</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 space-y-4">
                    <div className="bg-card border rounded-lg p-5">
                        <h3 className="font-semibold border-b pb-2 mb-3">Contact Info</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center text-muted-foreground">
                                <User size={16} className="mr-3 text-primary" /> {party.contactPerson || "N/A"}
                            </div>
                            <div className="flex items-center text-muted-foreground">
                                <Phone size={16} className="mr-3 text-primary" /> {party.phone || "N/A"}
                            </div>
                            <div className="flex items-center text-muted-foreground">
                                <MapPin size={16} className="mr-3 text-primary" /> {party.address || "N/A"}
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-5 flex flex-col items-center justify-center text-center">
                        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Total Bales Generated</p>
                        <p className="text-4xl font-mono font-black">{bales.length}</p>
                    </div>
                </div>

                <div className="md:col-span-3 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-card border rounded-lg p-4 flex flex-col items-center justify-center">
                            <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Created</p>
                            <p className="text-2xl font-mono font-bold text-amber-600">{createdBales}</p>
                        </div>
                        <div className="bg-card border rounded-lg p-4 flex flex-col items-center justify-center">
                            <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Packed</p>
                            <p className="text-2xl font-mono font-bold text-blue-600">{packedBales}</p>
                        </div>
                        <div className="bg-card border rounded-lg p-4 flex flex-col items-center justify-center">
                            <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Delivered</p>
                            <p className="text-2xl font-mono font-bold text-green-600">{deliveredBales}</p>
                        </div>
                    </div>

                    <h3 className="font-bold flex items-center gap-2 mt-8 mb-4 border-b pb-2">
                        <Truck className="w-5 h-5 text-indigo-500" /> Recent Deliveries
                    </h3>

                    <div className="bg-card border rounded-lg overflow-hidden">
                        <table className="data-table">
                            <thead>
                                <tr className="bg-muted/50">
                                    <th>Date</th>
                                    <th>Transport</th>
                                    <th>Bales Handled</th>
                                    <th>Staff Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                {deliveries.length === 0 ? (
                                    <tr><td colSpan={4} className="text-center py-4 text-muted-foreground">No deliveries recorded</td></tr>
                                ) : (
                                    deliveries.map(d => (
                                        <tr key={d.id}>
                                            <td>{new Date(d.deliveryDate).toLocaleDateString()}</td>
                                            <td className="font-medium text-indigo-600">{d.transportName}</td>
                                            <td className="font-mono">{d.bales?.length || 0} Bales</td>
                                            <td>{d.staffName}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PartyDetails;
