namespace BaleGodownApi.DTOs;

public class PackingSlipCreateDto
{
    public int PartyId { get; set; }
    public decimal BaleAverageMeter { get; set; }
    // Optionally we can pass the DeliverySlipId to pull the full meter automatically, 
    // or just pass the total meter directly if the frontend sums it up first.
    // Let's assume the user enters the total meter for packing (from multiple pieces).
    public decimal TotalMeter { get; set; } 
    public string PieceType { get; set; } = string.Empty;
    public int TotalPieces { get; set; }
}

public class PackingSlipReturnDto
{
    public int Id { get; set; }
    public int PartyId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public DateTime PackingDate { get; set; }
    public decimal BaleAverageMeter { get; set; }
    public decimal TotalMeter { get; set; }
    public int ExpectedBales { get; set; }
    public string PieceType { get; set; } = string.Empty;
    public int TotalPieces { get; set; }
    public List<BaleReturnDto> Bales { get; set; } = new();
}
