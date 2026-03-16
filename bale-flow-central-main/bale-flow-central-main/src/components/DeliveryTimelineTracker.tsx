import { useState, useEffect } from "react";
import { Truck, CheckCircle, Clock, Save, Hash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { toast } from "sonner";

export const DeliveryTimelineTracker = ({ role }: { role: "admin" | "staff" }) => {
    const [pendingOtps, setPendingOtps] = useState<any[]>([]);
    const [otpInputs, setOtpInputs] = useState<Record<number, string>>({});
    const [loading, setLoading] = useState(false);

    const loadOtps = async () => {
        try {
            // Staff sees admin verification initially to enter it, and transport verification.
            // Admin sees admin verification to generate and give to staff.
            const type = role === "admin" ? "admin_verification" : "admin_verification";
            const dataAdmin = await api.getPendingOtps("admin_verification");
            const dataTransport = await api.getPendingOtps("transport_verification");

            setPendingOtps([...dataAdmin, ...dataTransport]);
        } catch (err) {
            console.error("Failed to fetch pending deliveries", err);
        }
    };

    useEffect(() => {
        loadOtps();
    }, [role]);

    const handleVerifyOtp = async (deliveryId: number, otpType: string) => {
        const fullCode = otpInputs[deliveryId];
        if (!fullCode || fullCode.length < 6) {
            toast.error("Please enter a valid 6-digit OTP");
            return;
        }

        setLoading(true);
        try {
            await api.verifyOtp({ deliveryId, otpCode: fullCode, otpType });
            toast.success("OTP Verified Successfully! Status updated.");
            loadOtps();
            setOtpInputs(prev => ({ ...prev, [deliveryId]: "" }));
        } catch (err: any) {
            toast.error(err.message || "Invalid OTP code.");
        } finally {
            setLoading(false);
        }
    };

    if (pendingOtps.length === 0) {
        return (
            <div className="mt-8">
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                    {role === "admin" ? "Active Admin OTPs (Awaiting Staff Verification)" : "Ongoing Deliveries - Pending OTP Verification"}
                </h3>
                <div className="bg-card border rounded-lg p-8 text-center text-muted-foreground border-dashed">
                    No active deliveries pending OTP verification.
                </div>
            </div>
        );
    }
    return (
        <div className="mt-8">
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                {role === "admin" ? "Active Admin OTPs (Awaiting Staff Verification)" : "Ongoing Deliveries - Pending OTP Verification"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingOtps.map((otpGroup, index) => (
                    <div key={index} className="bg-card border rounded-lg p-5 hover:border-primary/50 transition-colors group relative overflow-hidden">

                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full ${otpGroup.otpType === "admin_verification" ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'}`}>
                                    {otpGroup.otpType === "admin_verification" ? <Clock size={18} /> : <Truck size={18} />}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">{otpGroup.partyName}</h3>
                                    <p className="text-xs text-muted-foreground font-medium tracking-wider">
                                        {otpGroup.baleCount} bales via {otpGroup.transportName}
                                    </p>
                                </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${otpGroup.otpType === "admin_verification" ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'}`}>
                                {otpGroup.otpType === "admin_verification" ? "Admin Auth" : "Transport Auth"}
                            </span>
                        </div>

                        {role === "admin" ? (
                            <div className="mt-4 bg-muted/30 p-4 rounded-md flex flex-col items-center justify-center border border-dashed">
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mb-2">
                                    {otpGroup.otpType === "admin_verification" ? "Give this code to Delivery Staff" : "Give this code to Transport Partner"}
                                </p>
                                <div className="text-3xl font-mono font-black text-primary tracking-[0.2em]">{otpGroup.otpCode}</div>
                            </div>
                        ) : (
                            <div className="mt-4 flex gap-2">
                                <div className="relative flex-1">
                                    <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        type="text"
                                        maxLength={6}
                                        placeholder="Enter 6-Digit OTP"
                                        className="pl-9 font-mono font-bold tracking-widest"
                                        value={otpInputs[otpGroup.deliveryId] || ""}
                                        onChange={e => setOtpInputs(prev => ({ ...prev, [otpGroup.deliveryId]: e.target.value.replace(/\D/g, '') }))}
                                    />
                                </div>
                                <Button disabled={loading} onClick={() => handleVerifyOtp(otpGroup.deliveryId, otpGroup.otpType)}>
                                    <CheckCircle size={14} className="mr-2" /> Verify
                                </Button>
                            </div>
                        )}

                    </div>
                ))}
            </div>
        </div>
    );
};
