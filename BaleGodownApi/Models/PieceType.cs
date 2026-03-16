namespace BaleGodownApi.Models;

public class PieceType
{
    public int Id { get; set; }
    public required string Name { get; set; } // Satin, Plain, Rayon, etc.

    // Navigation property
    public ICollection<DeliverySlip> DeliverySlips { get; set; } = new List<DeliverySlip>();
}
