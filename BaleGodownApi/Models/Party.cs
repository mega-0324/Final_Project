namespace BaleGodownApi.Models;

public class Party
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string ContactPerson { get; set; }
    public required string Phone { get; set; }
    public string? Address { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public ICollection<DeliverySlip> DeliverySlips { get; set; } = new List<DeliverySlip>();
    public ICollection<PackingSlip> PackingSlips { get; set; } = new List<PackingSlip>();
    public ICollection<Bale> Bales { get; set; } = new List<Bale>();
}
