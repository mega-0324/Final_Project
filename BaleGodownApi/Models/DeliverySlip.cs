namespace BaleGodownApi.Models;

public class DeliverySlip
{
    public int Id { get; set; }
    
    public int PartyId { get; set; }
    public Party Party { get; set; } = null!;

    public DateTime DeliveryDate { get; set; }
    public string TransportName { get; set; } = string.Empty;

    public int PieceTypeId { get; set; }
    public PieceType PieceType { get; set; } = null!;

    public int TotalPieces { get; set; }
    public int TotalBundles { get; set; }
    public decimal TotalMeter { get; set; }

    // Navigation properties
    public ICollection<Piece> Pieces { get; set; } = new List<Piece>();
}
