import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import PartyManagement from "./pages/PartyManagement";
import DeliverySlipEntry from "./pages/DeliverySlipEntry";
import PackingSlipUpload from "./pages/PackingSlipGeneration";
import BaleManagement from "./pages/BaleManagement";
import StaffPackingEntry from "./pages/StaffPackingEntry";
import WeeklyWage from "./pages/WeeklyWage";
import DeliveryLot from "./pages/DeliveryLot";
import StaffManagement from "./pages/StaffManagement";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";
import PartyDetails from "./pages/PartyDetails";
import StaffDetails from "./pages/StaffDetails";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route element={<AppLayout role="admin" />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/parties" element={<PartyManagement />} />
              <Route path="/parties/:id" element={<PartyDetails />} />
              <Route path="/delivery-slip" element={<DeliverySlipEntry />} />
              <Route path="/packing-slip" element={<PackingSlipUpload />} />
              <Route path="/bales" element={<BaleManagement />} />
              <Route path="/wages" element={<WeeklyWage />} />
              <Route path="/staff-management" element={<StaffManagement />} />
              <Route path="/staff/:id" element={<StaffDetails />} />
              <Route path="/reports" element={<Reports />} />
            </Route>
            {/* Packing Staff Routes */}
            <Route element={<AppLayout role="packing_staff" />}>
              <Route path="/packing" element={<StaffDashboard />} />
              <Route path="/staff-packing" element={<StaffPackingEntry />} />
            </Route>

            {/* Delivery Staff Routes */}
            <Route element={<AppLayout role="delivery_staff" />}>
              <Route path="/delivery" element={<DeliveryDashboard />} />
              <Route path="/delivery-lot" element={<DeliveryLot />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
