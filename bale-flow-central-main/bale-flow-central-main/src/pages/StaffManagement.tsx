import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Search, Phone, User, Trash2, Package, Truck } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const StaffManagement = () => {
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("0"); // Default to Packing (0)
  const [newPhone, setNewPhone] = useState("");

  const loadStaff = async () => {
    setLoading(true);
    try {
      const data = await api.getStaff();
      setStaffList(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load staff.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const handleAdd = async () => {
    if (!newName || !newPhone) {
      toast.error("All fields are required.");
      return;
    }
    try {
      await api.createStaff({
        name: newName,
        role: parseInt(newRole),
        phone: newPhone
      });
      toast.success("Staff member added successfully!");
      setNewName("");
      setNewPhone("");
      loadStaff();
    } catch (err) {
      console.error(err);
      toast.error("Error adding staff.");
    }
  };

  const filteredStaff = staffList.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Staff Management</h1>
        <p className="page-subtitle">Manage administrative and ground staff</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-lg p-5 space-y-4">
            <h3 className="text-sm font-semibold mb-4">Add Staff Member</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Full Name</label>
                <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g., S. Rajan" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Role</label>
                <Select value={newRole} onValueChange={setNewRole}>
                  <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Packing Staff</SelectItem>
                    <SelectItem value="1">Delivery Staff</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Phone</label>
                <Input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Contact number" />
              </div>
              <Button className="w-full mt-2" onClick={handleAdd}>
                <UserPlus size={16} className="mr-2" /> Register Staff
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              className="pl-10"
              placeholder="Search staff by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading ? (
              <div className="col-span-2 py-10 text-center text-muted-foreground font-mono">LOADING STAFF...</div>
            ) : filteredStaff.length === 0 ? (
              <div className="col-span-2 py-10 text-center text-muted-foreground">No staff found.</div>
            ) : filteredStaff.map((staff) => (
              <div
                key={staff.id}
                className="bg-card border rounded-lg p-5 hover:border-primary/50 transition-colors group cursor-pointer"
                onClick={() => navigate(`/staff/${staff.id}`)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${staff.role === "PackingStaff" ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'}`}>
                      {staff.role === "PackingStaff" ? <Package size={18} /> : <Truck size={18} />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{staff.name}</h3>
                      <p className="text-xs text-muted-foreground uppercase font-medium tracking-wider">
                        {staff.role === "PackingStaff" ? "PACKING STAFF" : "DELIVERY STAFF"}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={14} className="text-destructive" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Phone size={14} className="mr-2" /> {staff.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffManagement;
