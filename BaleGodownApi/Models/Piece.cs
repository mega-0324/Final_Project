namespace BaleGodownApi.Models;

public class Piece
{
    public int Id { get; set; }
    
    public int DeliverySlipId { get; set; }
    public DeliverySlip DeliverySlip { get; set; } = null!;

    public required string PieceNumber { get; set; }
    public decimal MeterLength { get; set; }
}
