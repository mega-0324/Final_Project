import { Outlet, useNavigate } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import { NotificationBell } from "./NotificationBell";

interface AppLayoutProps {
  role: "admin" | "packing_staff" | "delivery_staff";
}

const AppLayout = ({ role }: AppLayoutProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("bale_auth");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar role={role} onLogout={handleLogout} />
      <main className="ml-56 flex flex-col min-h-screen">
        <header className="flex h-16 items-center justify-end px-8 border-b bg-background shadow-sm z-40 sticky top-0">
          {role === "admin" && <NotificationBell />}
        </header>
        <div className="p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
