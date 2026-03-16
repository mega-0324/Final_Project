namespace BaleGodownApi.DTOs;

public class BaleReturnDto
{
    public int Id { get; set; }
    public int PackingSlipId { get; set; }
    public int PartyId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public string BaleNumber { get; set; } = string.Empty;
    public decimal TotalMeter { get; set; }
    public string Status { get; set; } = string.Empty;
}
