import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { UserCog, ArrowLeft, Phone, Package, Truck, Calendar } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

const StaffDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [staff, setStaff] = useState<any>(null);
    const [packTracks, setPackTracks] = useState<any[]>([]);
    const [deliveries, setDeliveries] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchDetails = async () => {
            try {
                const s = await api.getStaffById(parseInt(id));
                setStaff(s);

                if (s.role === "PackingStaff") {
                    // You might need a getPackTracks on api if not available
                    const pts = await (api as any).getPackTracks?.() || [];
                    setPackTracks(pts.filter((p: any) => p.staffId === parseInt(id)));
                } else {
                    const dlvs = await api.getDeliveries();
                    setDeliveries(dlvs.filter((d: any) => d.staffId === parseInt(id)));
                }
            } catch (err) {
                console.error(err);
                toast.error("Failed to load staff details");
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return <div className="p-10 text-center text-muted-foreground">Loading staff profile...</div>;
    }

    if (!staff) {
        return <div className="p-10 text-center text-muted-foreground">Staff not found.</div>;
    }

    const isPacker = staff.role === "PackingStaff";

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 border-b pb-4">
                <Button variant="ghost" size="icon" onClick={() => navigate("/staff-management")}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="page-title flex items-center gap-2">
                        <UserCog className="w-8 h-8 text-primary" /> {staff.name}
                    </h1>
                    <p className="page-subtitle">Staff Profile & Lifetime Activity</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-4">
                    <div className="bg-card border rounded-lg p-5">
                        <h3 className="font-semibold border-b pb-2 mb-3">Profile Info</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center text-muted-foreground">
                                <Phone size={16} className="mr-3 text-primary" /> {staff.phone || "N/A"}
                            </div>
                            <div className="flex items-center justify-between text-muted-foreground">
                                <span className="flex items-center"><UserCog size={16} className="mr-3 text-primary" /> Role</span>
                                <span className="font-mono bg-primary/10 text-primary px-2 py-0.5 rounded text-xs px-2">{staff.role}</span>
                            </div>
                            <div className="flex items-center text-muted-foreground">
                                <Calendar size={16} className="mr-3 text-primary" /> Joined: {new Date(staff.joiningDate).toLocaleDateString()}
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-5 flex flex-col items-center justify-center text-center">
                        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                            Lifetime {isPacker ? "Bales Packed" : "Deliveries Made"}
                        </p>
                        <p className="text-4xl font-mono font-black">
                            {isPacker ? packTracks.length : deliveries.length}
                        </p>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                    <h3 className="font-bold flex items-center gap-2 mb-4 border-b pb-2">
                        {isPacker ? <Package className="w-5 h-5 text-indigo-500" /> : <Truck className="w-5 h-5 text-amber-500" />}
                        Recent Activity Log
                    </h3>

                    <div className="bg-card border rounded-lg overflow-hidden">
                        <table className="data-table">
                            <thead>
                                <tr className="bg-muted/50">
                                    <th>Date</th>
                                    {isPacker ? <th>Bale Number</th> : <th>Transport</th>}
                                    {isPacker ? <th>Staff Verify</th> : <th>Bales Handled</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {isPacker ? (
                                    packTracks.length === 0 ? (
                                        <tr><td colSpan={3} className="text-center py-4 text-muted-foreground">No packing records</td></tr>
                                    ) : (
                                        packTracks.map((pt, idx) => (
                                            <tr key={idx}>
                                                <td>{new Date(pt.packingDate).toLocaleDateString()}</td>
                                                <td className="font-mono text-indigo-600 font-bold">{pt.baleNumber}</td>
                                                <td><span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold uppercase">Verified</span></td>
                                            </tr>
                                        ))
                                    )
                                ) : (
                                    (() => {
                                        const grouped: Record<string, any> = {};
                                        deliveries.forEach(d => {
                                            const key = `${new Date(d.deliveryDate).toLocaleDateString()}_${d.transportName}`;
                                            if (!grouped[key]) {
                                                grouped[key] = {
                                                    date: d.deliveryDate,
                                                    transport: d.transportName,
                                                    baleCount: 0,
                                                    status: d.status || "Created",
                                                    id: d.id
                                                };
                                            }
                                            grouped[key].baleCount++;
                                            if (d.status === "Delivered") grouped[key].status = "Delivered";
                                            else if (d.status === "Out for Delivery" && grouped[key].status !== "Delivered") grouped[key].status = "Out for Delivery";
                                        });
                                        const summary = Object.values(grouped);

                                        return summary.length === 0 ? (
                                            <tr><td colSpan={3} className="text-center py-4 text-muted-foreground">No delivery records</td></tr>
                                        ) : (
                                            summary.map(s => (
                                                <tr key={s.id}>
                                                    <td>{new Date(s.date).toLocaleDateString()}</td>
                                                    <td className="font-medium text-amber-600">{s.transport}</td>
                                                    <td className="flex items-center justify-between">
                                                        <span className="font-mono">{s.baleCount} Bales</span>
                                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${s.status === "Delivered" ? "bg-green-100 text-green-700" :
                                                                s.status === "Out for Delivery" ? "bg-blue-100 text-blue-700" :
                                                                    "bg-amber-100 text-amber-700"
                                                            }`}>
                                                            {s.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        );
                                    })()
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffDetails;
