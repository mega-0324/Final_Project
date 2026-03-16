namespace BaleGodownApi.DTOs;

public class DeliverySlipCreateDto
{
    public int PartyId { get; set; }
    public int PieceTypeId { get; set; }
    public int TotalBundles { get; set; }
    public string TransportName { get; set; } = string.Empty;
    public DateTime? DeliveryDate { get; set; }
    public List<PieceCreateDto> Pieces { get; set; } = new();
}

public class PieceCreateDto
{
    public required string PieceNumber { get; set; }
    public decimal MeterLength { get; set; }
}

public class DeliverySlipReturnDto
{
    public int Id { get; set; }
    public int PartyId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public DateTime DeliveryDate { get; set; }
    public string TransportName { get; set; } = string.Empty;
    public int PieceTypeId { get; set; }
    public string PieceTypeName { get; set; } = string.Empty;
    public int TotalPieces { get; set; }
    public int TotalBundles { get; set; }
    public decimal TotalMeter { get; set; }
    public List<PieceReturnDto> Pieces { get; set; } = new();
}

public class PieceReturnDto
{
    public int Id { get; set; }
    public string PieceNumber { get; set; } = string.Empty;
    public decimal MeterLength { get; set; }
}
