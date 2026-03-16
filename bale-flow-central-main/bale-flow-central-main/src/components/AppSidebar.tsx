import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Package,
  Truck,
  BarChart3,
  UserCog,
  DollarSign,
  ClipboardList,
  PackageCheck,
  LogOut,
} from "lucide-react";

const adminLinks = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/parties", icon: Users, label: "Parties" },
  { to: "/delivery-slip", icon: FileText, label: "Delivery Slip" },
  { to: "/packing-slip", icon: ClipboardList, label: "Packing Slip Auto-Scan" },
  { to: "/bales", icon: Package, label: "Bale Management" },
  { to: "/wages", icon: DollarSign, label: "Weekly Wages" },
  { to: "/staff-management", icon: UserCog, label: "Staff" },
  { to: "/reports", icon: BarChart3, label: "Reports" },
];

const packingLinks = [
  { to: "/packing", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/staff-packing", icon: PackageCheck, label: "Packing Entry" },
];

const deliveryLinks = [
  { to: "/delivery", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/delivery-lot", icon: Truck, label: "Delivery Lot" },
];

interface AppSidebarProps {
  role: "admin" | "packing_staff" | "delivery_staff";
  onLogout: () => void;
}

const AppSidebar = ({ role, onLogout }: AppSidebarProps) => {
  const location = useLocation();
  const links = role === "admin" ? adminLinks : role === "packing_staff" ? packingLinks : deliveryLinks;
  const roleDisplay = role === "admin" ? "Admin" : role === "packing_staff" ? "Packing Staff" : "Delivery Staff";

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-sidebar flex flex-col z-50">
      <div className="p-5 border-b border-sidebar-border">
        <h1 className="font-display text-sm font-bold text-sidebar-primary tracking-wider">
          BALE GODOWN
        </h1>
        <p className="text-xs text-sidebar-foreground mt-0.5 opacity-60 capitalize">{role} Panel</p>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${isActive
                ? "text-sidebar-primary bg-sidebar-accent"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={onLogout}
        className="flex items-center gap-3 px-5 py-4 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors border-t border-sidebar-border"
      >
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
};

export default AppSidebar;
