import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Trash2, MapPin, Phone, User } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const PartyManagement = () => {
  const navigate = useNavigate();
  const [parties, setParties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [newName, setNewName] = useState("");
  const [newContact, setNewContact] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newAddress, setNewAddress] = useState("");

  const loadParties = async () => {
    setLoading(true);
    try {
      const data = await api.getParties();
      setParties(data);
    } catch (err) {
      console.error("Failed to load parties", err);
      toast.error("Failed to load parties from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParties();
  }, []);

  const handleAdd = async () => {
    if (!newName) {
      toast.error("Party name is required.");
      return;
    }
    try {
      await api.createParty({
        name: newName,
        contactPerson: newContact,
        phone: newPhone,
        address: newAddress
      });
      toast.success("Party added successfully!");
      setNewName("");
      setNewContact("");
      setNewPhone("");
      setNewAddress("");
      loadParties();
    } catch (err) {
      console.error("Failed to add party", err);
      toast.error("Error adding party.");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      if (!window.confirm("Are you sure you want to delete this party?")) return;
      await api.deleteParty(id);
      toast.success("Party deleted successfully!");
      loadParties();
    } catch (err) {
      console.error("Failed to delete party", err);
      toast.error("Error deleting party.");
    }
  };

  const filteredParties = parties.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.contactPerson?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Party Management</h1>
        <p className="page-subtitle">Add and manage your client parties</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-lg p-5 space-y-4 sticky top-6">
            <h3 className="text-sm font-semibold mb-4">Add New Party</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Party Name</label>
                <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g., Sri Vari Tex" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Contact Person</label>
                <Input value={newContact} onChange={(e) => setNewContact(e.target.value)} placeholder="Name" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Phone</label>
                <Input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Number" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Address</label>
                <Input value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="Location" />
              </div>
              <Button className="w-full mt-2" onClick={handleAdd}>
                <Plus size={16} className="mr-2" /> Add Party
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              className="pl-10"
              placeholder="Search by name or contact..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading ? (
              <div className="col-span-2 text-center py-10 text-muted-foreground">Loading parties...</div>
            ) : filteredParties.length === 0 ? (
              <div className="col-span-2 text-center py-10 text-muted-foreground">No parties found.</div>
            ) : (
              filteredParties.map((party) => (
                <div
                  key={party.id}
                  className="bg-card border rounded-lg p-5 hover:border-primary/50 transition-colors group cursor-pointer"
                  onClick={() => navigate(`/parties/${party.id}`)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{party.name}</h3>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); handleDelete(party.id); }}>
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <User size={14} className="mr-2" /> {party.contactPerson || "N/A"}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Phone size={14} className="mr-2" /> {party.phone || "N/A"}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin size={14} className="mr-2" /> {party.address || "N/A"}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartyManagement;
