namespace BaleGodownApi.Models;

public class Bale
{
    public int Id { get; set; }

    public int PackingSlipId { get; set; }
    public PackingSlip PackingSlip { get; set; } = null!;

    public int PartyId { get; set; }
    public Party Party { get; set; } = null!;

    public required string BaleNumber { get; set; }
    public decimal TotalMeter { get; set; }
    public BaleStatus Status { get; set; }

    // Navigation properties
    public ICollection<PackTrack> PackTracks { get; set; } = new List<PackTrack>();
    public ICollection<Delivery> Deliveries { get; set; } = new List<Delivery>();
}
