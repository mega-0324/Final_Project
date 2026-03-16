namespace BaleGodownApi.Models;

public class PackingSlip
{
    public int Id { get; set; }

    public int PartyId { get; set; }
    public Party Party { get; set; } = null!;

    public DateTime PackingDate { get; set; }
    public decimal BaleAverageMeter { get; set; }
    public decimal TotalMeter { get; set; }
    public int ExpectedBales { get; set; }
    public string PieceType { get; set; } = string.Empty;
    public int TotalPieces { get; set; }

    // Navigation properties
    public ICollection<Bale> Bales { get; set; } = new List<Bale>();
}
