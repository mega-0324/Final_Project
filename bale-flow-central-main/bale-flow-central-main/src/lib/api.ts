const API_BASE_URL = "http://localhost:5247/api";

export const api = {
    // Dashboard Methods
    getDashboardStats: async () => {
        const res = await fetch(`${API_BASE_URL}/Dashboard/stats`);
        return res.json();
    },

    // Party Methods
    getParties: async () => {
        const res = await fetch(`${API_BASE_URL}/Party`);
        return res.json();
    },
    getPartyById: async (id: number) => {
        const res = await fetch(`${API_BASE_URL}/Party/${id}`);
        return res.json();
    },
    createParty: async (party: { name: string; contactPerson: string; phone: string; address?: string }) => {
        const res = await fetch(`${API_BASE_URL}/Party`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(party),
        });
        return res.json();
    },
    deleteParty: async (id: number) => {
        const res = await fetch(`${API_BASE_URL}/Party/${id}`, {
            method: "DELETE",
        });
        return res.ok;
    },

    // Bale Methods
    getBales: async (partyId?: number, status?: string) => {
        let url = `${API_BASE_URL}/Bale`;
        const params = new URLSearchParams();
        if (partyId) params.append("partyId", partyId.toString());
        if (status) params.append("status", status);
        if (params.toString()) url += `?${params.toString()}`;
        const res = await fetch(url);
        return res.json();
    },

    // Staff Methods
    getStaff: async () => {
        const res = await fetch(`${API_BASE_URL}/Staff`);
        return res.json();
    },
    getStaffById: async (id: number) => {
        const res = await fetch(`${API_BASE_URL}/Staff/${id}`);
        return res.json();
    },
    createStaff: async (staff: { name: string; role: number; phone: string }) => {
        const res = await fetch(`${API_BASE_URL}/Staff`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(staff),
        });
        return res.json();
    },

    // PieceType Methods
    getPieceTypes: async () => {
        const res = await fetch(`${API_BASE_URL}/PieceType`);
        return res.json();
    },
    createPieceType: async (pieceType: { name: string }) => {
        const res = await fetch(`${API_BASE_URL}/PieceType`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pieceType),
        });
        return res.json();
    },

    // DeliverySlip Methods
    getDeliverySlips: async () => {
        const res = await fetch(`${API_BASE_URL}/DeliverySlip`);
        return res.json();
    },
    createDeliverySlip: async (slip: any) => {
        const res = await fetch(`${API_BASE_URL}/DeliverySlip`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(slip),
        });
        return res.json();
    },

    // PackingSlip Methods
    getPackingSlips: async () => {
        const res = await fetch(`${API_BASE_URL}/PackingSlip`);
        return res.json();
    },
    createPackingSlip: async (slip: any) => {
        const res = await fetch(`${API_BASE_URL}/PackingSlip`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(slip),
        });
        return res.json();
    },
    printPackingSlip: async (id: number) => {
        window.open(`${API_BASE_URL}/PackingSlip/${id}/print`, "_blank");
    },

    // Wage & Work Methods
    getPackTracks: async () => {
        const res = await fetch(`${API_BASE_URL}/WorkAndWage/packtracks`);
        return res.json();
    },
    recordPackTrack: async (track: any) => {
        const res = await fetch(`${API_BASE_URL}/WorkAndWage/packtracks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(track),
        });
        return res.json();
    },
    calculateWages: async (req: any) => {
        const res = await fetch(`${API_BASE_URL}/WorkAndWage/wages/calculate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req),
        });
        return res.json();
    },

    // Delivery Methods
    getDeliveries: async () => {
        const res = await fetch(`${API_BASE_URL}/Delivery`);
        return res.json();
    },
    recordDelivery: async (delivery: any) => {
        const res = await fetch(`${API_BASE_URL}/Delivery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(delivery),
        });
        return res.json();
    },
    recordDeliveriesBulk: async (bulkDto: any) => {
        const res = await fetch(`${API_BASE_URL}/Delivery/bulk`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bulkDto),
        });
        return res.json();
    },
    verifyOtp: async (data: { deliveryId: number; otpCode: string; otpType: string }) => {
        const res = await fetch(`${API_BASE_URL}/Delivery/otp/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Invalid or expired OTP");
        return res.json();
    },
    getPendingOtps: async (type: string) => {
        const res = await fetch(`${API_BASE_URL}/Delivery/otp/pending?type=${type}`);
        return res.json();
    },

    // Notification Methods
    getNotifications: async () => {
        const res = await fetch(`${API_BASE_URL}/Notification`);
        return res.json();
    },
    toggleNotificationRead: async (id: number) => {
        const res = await fetch(`${API_BASE_URL}/Notification/${id}/toggle-read`, {
            method: "PATCH",
        });
        return res.json();
    }
};
